// main.js — bot bootstrap (ESM).
//
// Plugin hot-reload (fs.watch + require.cache) was dropped in the ESM
// migration: ES modules can't be re-imported with fresh state. Plugins load
// once via dynamic import() at startup; restart to pick up edits.

import "./config.js";

import pino from "pino";
import fs from "fs";
import path from "path";
import os from "os";
import cp from "child_process";
import _ from "lodash";
import yargs from "yargs/yargs";
import chalk from "chalk";
import NodeCache from "node-cache";
import qrcode from "qrcode-terminal";
import { Boom } from "@hapi/boom";
import { fileURLToPath } from "url";
import { dirname } from "path";

import {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
  Browsers,
  delay,
} from "baileys";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

import * as simple from "./lib/core/simple.js";
import mongoDB from "./lib/database/mongoDB.js";
import api from "./lib/api/api.js";
import { loadPlugins } from "./lib/core/plugin-loader.js";
import { quickTest } from "./lib/core/quick-test.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ── globals ────────────────────────────────────────────────────────────────
global.api = api; // short API client: api.get("/downloader/tiktok", { url })
global.timestamp = { start: new Date() };
global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse());
global.prefix = Config.prefix;

// Legacy URL-builder kept for plugins that still call global.API(name, path, query).
global.API = (name, path = "/", query = {}, apikeyqueryname) =>
  (name in Config.APIs ? Config.APIs[name] : name) +
  path +
  (query || apikeyqueryname
    ? "?" +
      new URLSearchParams(
        Object.entries({
          ...query,
          ...(apikeyqueryname
            ? { [apikeyqueryname]: Config.APIKeys[name in Config.APIs ? Config.APIs[name] : name] }
            : {}),
        })
      )
    : "");

// ── database ─────────────────────────────────────────────────────────────────
// CloudDBAdapter (and its `got` dep) is imported lazily, only for http(s) DBs.
let dbAdapter;
if (/https?:\/\//.test(opts.db || "")) {
  const { default: CloudDBAdapter } = await import("./lib/database/cloudDBAdapter.js");
  dbAdapter = new CloudDBAdapter(opts.db);
} else if (/mongodb/.test(opts.db)) {
  dbAdapter = new mongoDB(opts.db);
} else {
  dbAdapter = new JSONFile((opts._[0] ? opts._[0] + "_" : "") + "database.json");
}
// lowdb v7: defaultData is required. Passing `null` keeps `db.data === null`
// until the first read() — preserving the v2 lazy-load semantics the rest of
// the code (loadDatabase / `db.data == null` guards) relies on.
global.db = new Low(dbAdapter, null);
global.DATABASE = global.db;

global.loadDatabase = async function loadDatabase() {
  if (global.db.READ) {
    // already loading — wait for it
    return new Promise((resolve) =>
      setInterval(function () {
        if (!global.db.READ) {
          clearInterval(this);
          resolve(global.db.data == null ? global.loadDatabase() : global.db.data);
        }
      }, 1000)
    );
  }
  if (global.db.data !== null) return;
  global.db.READ = true;
  await global.db.read();
  global.db.READ = false;
  global.db.data = {
    users: {},
    chats: {},
    stats: {},
    msgs: {},
    sticker: {},
    ...(global.db.data || {}),
  };
  global.db.chain = _.chain(global.db.data);
};
loadDatabase();

// ── auth + socket ────────────────────────────────────────────────────────────
const authFolder = "" + (opts._[0] || "sessions");
global.isInit = !fs.existsSync(authFolder);

const logger = pino({ level: "silent" });
let { state: authState, saveCreds } = await useMultiFileAuthState(authFolder);
const { version, isLatest } = await fetchLatestBaileysVersion();
console.log(chalk.magenta(`-- using WA v${version.join(".")}, isLatest: ${isLatest} --`));

const msgRetryCounterCache = new NodeCache();
const userDevicesCache = new NodeCache();
const groupCache = new NodeCache({ stdTTL: 5 * 60, useClones: false });
const msgCache = new NodeCache({ stdTTL: 30 * 60, useClones: false, maxKeys: 5000 });
global.groupCache = groupCache;
global.msgCache = msgCache;

const connectionOptions = {
  version,
  logger,
  auth: {
    creds: authState.creds,
    keys: makeCacheableSignalKeyStore(authState.keys, logger),
  },
  browser: Browsers.ubuntu("Chrome"),
  markOnlineOnConnect: true,
  syncFullHistory: true,
  generateHighQualityLinkPreview: true,
  connectTimeoutMs: 60_000,
  keepAliveIntervalMs: 30_000,
  defaultQueryTimeoutMs: undefined,
  msgRetryCounterCache,
  userDevicesCache,
  cachedGroupMetadata: async (jid) => groupCache.get(jid),
  getMessage: async (key) => {
    if (!key?.id) return undefined;
    return msgCache.get(key.id) || undefined;
  },
  // wrap interactive messages in a viewOnceMessage so deviceListMetadata travels with them
  patchMessageBeforeSending: (message) => {
    const requiresContext = !!(
      message.buttonsMessage ||
      message.templateMessage ||
      message.listMessage
    );
    if (!requiresContext) return message;
    return {
      viewOnceMessage: {
        message: {
          messageContextInfo: { deviceListMetadataVersion: 2, deviceListMetadata: {} },
          ...message,
        },
      },
    };
  },
};
// exported so other modules (e.g. lib/cluster.js) can reuse the same socket config
export { connectionOptions };

global.conn = simple.makeWASocket(connectionOptions);

// keep groupCache fresh so cachedGroupMetadata stays correct. Defined here (not
// inline) so reloadHandler can re-bind it after a socket restart.
global.groupsUpdate = async (updates) => {
  for (const event of [].concat(updates || [])) {
    if (!event?.id) continue;
    try {
      groupCache.set(event.id, await conn.groupMetadata(event.id));
    } catch {}
  }
};

// Stash incoming/outgoing messages in the in-memory msgCache so getMessage()
// can answer retry requests. Nothing here is written to the database file.
global.cacheMessage = ({ messages }) => {
  for (const msg of messages || []) {
    if (msg?.key?.id && msg.message) msgCache.set(msg.key.id, msg.message);
  }
};

// ── periodic db save + tmp cleanup ───────────────────────────────────────────
if (!opts.test && global.db) {
  setInterval(async () => {
    if (global.db.data) await global.db.write();
    if (!opts.tmp && (global.support || {}).find) {
      for (const dir of [os.tmpdir(), "tmp"])
        cp.spawn("find", [dir, "-amin", "3", "-type", "f", "-delete"]);
    }
  }, 30 * 1000);
}

// wipe the dead session folder and re-init a fresh in-memory auth state, then
// point connectionOptions.auth at it. Without the re-init, an in-process
// reconnect would reuse the stale (logged-out) creds and loop on 401.
async function resetSession() {
  try {
    fs.rmSync(authFolder, { recursive: true, force: true });
  } catch {}
  ({ state: authState, saveCreds } = await useMultiFileAuthState(authFolder));
  connectionOptions.auth = {
    creds: authState.creds,
    keys: makeCacheableSignalKeyStore(authState.keys, logger),
  };
}

// re-entrancy guard: a single close event must trigger exactly ONE reconnect.
// Without this, every "close" stacks another reloadHandler(true) → sockets
// pile up → each closes again → the cascading 401 reconnect loop.
let isRestarting = false;

async function connectionUpdate(update) {
  const { connection, lastDisconnect, qr } = update;
  global.timestamp.connect = new Date();

  // Pairing code: request it once the socket starts connecting (the noise
  // handshake is ready by then), only while unregistered. The `registered`
  // guard + reconnect routing below is what stops it from spamming codes.
  if (connection === "connecting" && Config.usePairing && !conn.authState.creds.registered) {
    const phone = String(Config.botNumber || "").replace(/\D/g, "");
    if (!/^\d{7,15}$/.test(phone)) {
      console.log(
        chalk.red("Config.botNumber tidak valid — isi nomor bot (cth: 62xxx) di config.js")
      );
      process.exit(0);
    }
    await delay(1500);
    try {
      let code = await conn.requestPairingCode(phone, Config.pairingCode);
      code = code?.match(/.{1,4}/g)?.join("-") || code;
      console.log(
        chalk.black(chalk.bgGreen("Your Pairing Code : ")),
        chalk.black(chalk.white(code))
      );
    } catch (e) {
      console.log(chalk.red("-- Gagal generate pairing code --"), e?.message || e);
    }
  }

  // Render the QR ourselves when not using pairing (printQRInTerminal is
  // deprecated in Baileys v7).
  if (qr && !Config.usePairing) {
    console.log(chalk.yellow("-- Scan QR di bawah ini dengan WhatsApp --"));
    qrcode.generate(qr, { small: true });
  }

  if (connection === "connecting") console.log(chalk.yellow("-- Connecting... --"));

  if (connection === "open")
    console.log(chalk.green(`-- ✅ Connected as ${conn.user?.name || conn.user?.id || ""} --`));

  if (connection === "close" && !isRestarting) {
    isRestarting = true;
    const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;

    switch (reason) {
      // transient — reconnect in-process, keep the session.
      case DisconnectReason.connectionLost:
      case DisconnectReason.connectionClosed:
      case DisconnectReason.timedOut:
      case DisconnectReason.connectionReplaced:
        console.log(chalk.yellow(`-- ⚠️ Koneksi terputus (${reason}), menyambung ulang... --`));
        await delay(2000);
        isRestarting = false;
        return void global.reloadHandler(true).catch(console.error);

      // fires right after a successful pair — reconnect cleanly, keep creds.
      case DisconnectReason.restartRequired:
        console.log(
          chalk.cyan("-- 🔄 Restart diperlukan (pairing sukses), menyambung ulang... --")
        );
        isRestarting = false;
        return void global.reloadHandler(true).catch(console.error);

      // fatal — the session is dead. Wipe it, re-init fresh auth, then
      // reconnect in-process so the pairing flow runs again on a clean state.
      case DisconnectReason.loggedOut:
      case DisconnectReason.badSession:
      case DisconnectReason.forbidden:
      case DisconnectReason.multideviceMismatch:
        console.log(chalk.red(`-- ❌ Sesi tidak valid (${reason}), reset & pairing ulang... --`));
        await resetSession();
        await delay(2000);
        isRestarting = false;
        return void global.reloadHandler(true).catch(console.error);

      default:
        console.log(
          chalk.yellow(`-- ⚠️ Koneksi tertutup (${reason ?? "unknown"}), menyambung ulang... --`)
        );
        await delay(2000);
        isRestarting = false;
        return void global.reloadHandler(true).catch(console.error);
    }
  }

  if (global.db.data == null) await loadDatabase();
}

// ── handler (re)loader ───────────────────────────────────────────────────────
// Under ESM handler.js is imported once and cached (not re-read from disk).
let isFirstLoad = true;
let handlerModulePromise = null;
global.reloadHandler = async function (restartSocket) {
  if (!handlerModulePromise) handlerModulePromise = import("./handler.js");
  const handlerNs = await handlerModulePromise;
  const handlerModule = handlerNs.default ?? handlerNs;

  if (restartSocket) {
    try {
      global.conn.ws.close();
    } catch {}
    global.conn = { ...global.conn, ...simple.makeWASocket(connectionOptions) };
  }

  if (!isFirstLoad) {
    conn.ev.off("messages.upsert", conn.handler);
    conn.ev.off("messages.upsert", global.cacheMessage);
    conn.ev.off("group-participants.update", conn.participantsUpdate);
    conn.ev.off("groups.update", global.groupsUpdate);
    conn.ev.off("message.delete", conn.onDelete);
    conn.ev.off("connection.update", conn.connectionUpdate);
    conn.ev.off("creds.update", conn.credsUpdate);
  }

  conn.welcome = "Selamat datang @user di group @subject utamakan baca desk ya \n@desc";
  conn.bye = "Selamat tinggal @user 👋";
  conn.promote = "@user sekarang admin!";
  conn.demote = "@user sekarang bukan admin!";

  conn.handler = handlerModule.handler.bind(conn);
  conn.participantsUpdate = handlerModule.participantsUpdate.bind(conn);
  conn.onDelete = handlerModule.delete.bind(conn);
  conn.connectionUpdate = connectionUpdate.bind(conn);
  conn.credsUpdate = saveCreds.bind(conn);

  conn.ev.on("messages.upsert", conn.handler);
  conn.ev.on("messages.upsert", global.cacheMessage);
  conn.ev.on("group-participants.update", conn.participantsUpdate);
  conn.ev.on("groups.update", global.groupsUpdate);
  conn.ev.on("message.delete", conn.onDelete);
  conn.ev.on("connection.update", conn.connectionUpdate);
  conn.ev.on("creds.update", conn.credsUpdate);

  isFirstLoad = false;
  return true;
};

// ── plugin loader ────────────────────────────────────────────────────────────
const pluginsDir = path.join(__dirname, "plugins");
global.plugins = await loadPlugins(pluginsDir, conn.logger);

await global.reloadHandler();

// ── quick environment check (helper binaries) ────────────────────────────────
quickTest(conn.logger)
  .then(() => conn.logger.info("Quick Test Done"))
  .catch(console.error);

process.on("uncaughtException", console.error);
process.on("unhandledRejection", console.error);
