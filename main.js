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
const { state: authState, saveCreds } = await useMultiFileAuthState(authFolder);
const { version, isLatest } = await fetchLatestBaileysVersion();
console.log(chalk.magenta(`-- using WA v${version.join(".")}, isLatest: ${isLatest} --`));

// In-memory caches that keep the socket healthy and cut down on reconnect loops:
//   - msgRetryCounterCache: tracks decrypt-retry attempts so the socket doesn't
//     spin in a "Waiting for this message" / retry storm.
//   - groupCache: feeds cachedGroupMetadata so group sends don't refetch
//     metadata on every message (a common source of timeouts → close).
//   - userDevicesCache: caches device lists for the same reason.
//   - msgCache: recent outgoing/incoming messages for getMessage(). Kept ONLY
//     in memory (TTL-evicted) so it never bloats the database file on disk.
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

// pairing-code login — uses Config.botNumber (no interactive prompt)
if (Config.usePairing && !conn.authState.creds.registered) {
  const phone = String(Config.botNumber || "").replace(/\D/g, "");
  if (!phone || phone.length < 10) {
    console.log(
      chalk.red("Config.botNumber tidak valid — isi nomor bot (cth: 62xxx) di config.js")
    );
    process.exit(1);
  }
  console.log(chalk.bgWhite(chalk.blue("-- Please wait, generating pairing code... --")));
  await delay(3000);
  let code = await conn.requestPairingCode(phone, Config.pairingCode);
  code = code?.match(/.{1,4}/g)?.join("-") || code;
  console.log(chalk.black(chalk.bgGreen("Your Pairing Code : ")), chalk.black(chalk.white(code)));
}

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

// ── connection updates ───────────────────────────────────────────────────────
async function connectionUpdate(update) {
  const { connection, lastDisconnect, qr } = update;
  global.timestamp.connect = new Date();

  // Render the QR ourselves (printQRInTerminal is deprecated in Baileys v7).
  if (!Config.usePairing) {
    console.log(chalk.yellow("-- QR on v7 has been deprecated, please use pairing instead --"));
    
  }

  if (connection === "connecting") {
    console.log(chalk.yellow("-- Connecting... --"));
  }

  if (connection === "open") {
    console.log(
      chalk.green(`-- ✅ Connected as ${conn.user?.name || conn.user?.id || ""} --`)
    );
  }

  if (connection === "close") {
    const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;

    // loggedOut / forbidden are permanent — the session is dead, stop trying.
    if (reason === DisconnectReason.loggedOut || reason === DisconnectReason.forbidden) {
      console.log(
        chalk.red(
          `-- ❌ Sesi logout (${reason}). Hapus folder '${authFolder}' lalu login ulang. --`
        )
      );
      return;
    }

    // restartRequired (515) fires right after pairing — Baileys wants a fresh
    // socket; reconnect immediately without delay.
    if (reason === DisconnectReason.restartRequired) {
      console.log(chalk.cyan("-- 🔄 Restart diperlukan, menyambung ulang... --"));
      await global.reloadHandler(true).catch(console.error);
      return;
    }

    // everything else (connectionClosed/Lost/timedOut/badSession/replaced/…):
    // back off briefly and reconnect.
    console.log(
      chalk.yellow(`-- ⚠️ Koneksi tertutup (${reason ?? "unknown"}), menyambung ulang... --`)
    );
    await delay(1500);
    await global.reloadHandler(true).catch(console.error);
    return;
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
