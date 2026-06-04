// main.js — bot bootstrap (ESM).
//
// Plugin hot-reload (fs.watch + require.cache) was dropped in the ESM
// migration: ES modules can't be re-imported with fresh state. Plugins load
// once via dynamic import() at startup; restart to pick up edits.

import "./config.js";

import pino from "pino";
import ws from "ws";
import fs from "fs";
import path from "path";
import os from "os";
import cp from "child_process";
import _ from "lodash";
import yargs from "yargs/yargs";
import fetch from "node-fetch";
import chalk from "chalk";
import { fileURLToPath, pathToFileURL } from "url";
import { dirname } from "path";

import { useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } from "baileys";

import * as simple from "./lib/simple.js";
import mongoDB from "./lib/mongoDB.js";
import * as localLowdb from "./lib/lowdb/index.js";
import api from "./lib/api.js";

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

// ── lowdb (prefer installed package, fall back to bundled copy) ──────────────
let lowdbModule;
try {
  lowdbModule = await import("lowdb");
} catch (_e) {
  lowdbModule = localLowdb;
}
const { Low, JSONFile } = lowdbModule;

// ── database ─────────────────────────────────────────────────────────────────
// CloudDBAdapter (and its `got` dep) is imported lazily, only for http(s) DBs.
let dbAdapter;
if (/https?:\/\//.test(opts.db || "")) {
  const { default: CloudDBAdapter } = await import("./lib/cloudDBAdapter.js");
  dbAdapter = new CloudDBAdapter(opts.db);
} else if (/mongodb/.test(opts.db)) {
  dbAdapter = new mongoDB(opts.db);
} else {
  dbAdapter = new JSONFile((opts._[0] ? opts._[0] + "_" : "") + "database.json");
}
global.db = new Low(dbAdapter);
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
const usePairingCode = process.argv.includes("--code") || process.argv.includes("--pairing");

const authFolder = "" + (opts._[0] || "sessions");
global.isInit = !fs.existsSync(authFolder);

const { state: authState, saveCreds } = await useMultiFileAuthState(authFolder);
const { version, isLatest } = await fetchLatestBaileysVersion();
console.log(chalk.magenta(`-- using WA v${version.join(".")}, isLatest: ${isLatest} --`));

const connectionOptions = {
  printQRInTerminal: !usePairingCode,
  syncFullHistory: true,
  markOnlineOnConnect: true,
  connectTimeoutMs: 60000,
  defaultQueryTimeoutMs: 0,
  keepAliveIntervalMs: 10000,
  generateHighQualityLinkPreview: true,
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
  auth: authState,
  browser: ["Ubuntu", "Chrome", "20.0.04"],
  logger: pino({ level: "silent" }),
  version,
};
// exported so other modules (e.g. lib/cluster.js) can reuse the same socket config
export { connectionOptions };

global.conn = simple.makeWASocket(connectionOptions);

// pairing-code login — uses Config.botNumber (no interactive prompt)
if (usePairingCode && !conn.authState.creds.registered) {
  const phone = String(Config.botNumber || "").replace(/\D/g, "");
  if (!phone || phone.length < 10) {
    console.log(
      chalk.red("Config.botNumber tidak valid — isi nomor bot (cth: 62xxx) di config.js")
    );
    process.exit(1);
  }
  console.log(chalk.bgWhite(chalk.blue("-- Please wait, generating pairing code... --")));
  setTimeout(async () => {
    let code = await conn.requestPairingCode(phone);
    code = code?.match(/.{1,4}/g)?.join("-") || code;
    console.log(chalk.black(chalk.bgGreen("Your Pairing Code : ")), chalk.black(chalk.white(code)));
  }, 3000);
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
  const { lastDisconnect } = update;
  global.timestamp.connect = new Date();

  if (
    lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut &&
    lastDisconnect?.error &&
    conn.ws.readyState !== ws.CONNECTING
  ) {
    console.log(await global.reloadHandler(true));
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
  // handler.js default-exports { handler, participantsUpdate, delete }; `delete`
  // is a reserved word so it's only reachable via the default export object.
  const handlerModule = handlerNs.default ?? handlerNs;

  if (restartSocket) {
    try {
      global.conn.ws.close();
    } catch {}
    global.conn = { ...global.conn, ...simple.makeWASocket(connectionOptions) };
  }

  if (!isFirstLoad) {
    conn.ev.off("messages.upsert", conn.handler);
    conn.ev.off("group-participants.update", conn.participantsUpdate);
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
  conn.ev.on("group-participants.update", conn.participantsUpdate);
  conn.ev.on("message.delete", conn.onDelete);
  conn.ev.on("connection.update", conn.connectionUpdate);
  conn.ev.on("creds.update", conn.credsUpdate);

  isFirstLoad = false;
  return true;
};

// ── plugin loader ────────────────────────────────────────────────────────────
const pluginsDir = path.join(__dirname, "plugins");
const isJsFile = (name) => /\.js$/.test(name);

// Recursively collect relative posix-style paths to all .js plugins.
const walkPlugins = (dir, prefix = "") => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? prefix + "/" + entry.name : entry.name;
    if (entry.isDirectory()) out.push(...walkPlugins(path.join(dir, entry.name), rel));
    else if (entry.isFile() && isJsFile(entry.name)) out.push(rel);
  }
  return out;
};

// Command plugins default-export a function-with-props; event-only plugins
// expose named exports (before/all/…) with no default. Normalize to the object.
const normalizePlugin = (ns) => (ns && ns.default != null ? ns.default : ns);

global.plugins = {};
for (const file of walkPlugins(pluginsDir)) {
  try {
    const ns = await import(pathToFileURL(path.join(pluginsDir, file)).href);
    global.plugins[file] = normalizePlugin(ns);
  } catch (e) {
    conn.logger.error(e);
    delete global.plugins[file];
  }
}
global.plugins = Object.fromEntries(
  Object.entries(global.plugins).sort(([a], [b]) => a.localeCompare(b))
);
console.log(Object.keys(global.plugins));

await global.reloadHandler();

// ── quick environment check (helper binaries) ────────────────────────────────
async function quickTest() {
  const tests = [
    ["ffmpeg"],
    ["ffprobe"],
    [
      "ffmpeg",
      [
        "-hide_banner",
        "-loglevel",
        "error",
        "-filter_complex",
        "color",
        "-frames:v",
        "1",
        "-f",
        "webp",
        "-",
      ],
    ],
    ["convert"],
    ["magick"],
    ["gm"],
    ["find", ["--version"]],
  ];
  const probes = await Promise.all(
    tests.map(([cmd, args]) =>
      Promise.race([
        new Promise((resolve) =>
          cp.spawn(cmd, args || []).on("close", (code) => resolve(code !== 127))
        ),
        new Promise((resolve) => cp.spawn(cmd, args || []).on("error", () => resolve(false))),
      ])
    )
  );
  const [ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find] = probes;
  const support = (global.support = { ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find });
  Object.freeze(global.support);

  if (!support.ffmpeg)
    conn.logger.warn("Please install ffmpeg for sending videos (pkg install ffmpeg)");
  if (support.ffmpeg && !support.ffmpegWebp)
    conn.logger.warn("Stickers may not be animated without libwebp on ffmpeg");
  if (!support.convert && !support.magick && !support.gm)
    conn.logger.warn("Stickers may not work without imagemagick (pkg install imagemagick)");
}

quickTest()
  .then(() => conn.logger.info("Quick Test Done"))
  .catch(console.error);

process.on("uncaughtException", console.error);
