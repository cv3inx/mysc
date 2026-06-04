// Plugin discovery + loading. Walks the plugins directory and dynamically
// imports every .js file, normalizing each module into the shape the handler
// expects (a command function-with-props, or an event object with before/all).

import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const isJsFile = (name) => /\.js$/.test(name);

// Recursively collect relative posix-style paths to all .js plugins.
export function walkPlugins(dir, prefix = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...walkPlugins(path.join(dir, entry.name), rel));
    else if (entry.isFile() && isJsFile(entry.name)) out.push(rel);
  }
  return out;
}

// New-format plugins default-export an object: { command, handler, isOwner, … }.
// Map its declarative fields onto the internal function-with-props shape the
// handler already understands, so handler.js needs no changes.
//
//   new field      -> internal field
//   handler        -> the callable plugin function
//   usage          -> appended to help text
//   description    -> help meta
//   isOwner        -> owner        isGroup    -> group
//   isPrivate      -> private      isAdmin    -> admin
//   isBotAdmin     -> botAdmin     isNsfw     -> nsfw
//   wait:true      -> auto-reply Config.wait before running handler
// Unknown/extra fields (limit, premium, rpg, register, exp, before, all,
// after, fail, customPrefix, level, command, alias, category, disabled, …)
// are copied through untouched, so anything the old format supported still works.
const NEW_FORMAT_ALIASES = {
  isOwner: "owner",
  isROwner: "rowner",
  isMods: "mods",
  isGroup: "group",
  isPrivate: "private",
  isAdmin: "admin",
  isBotAdmin: "botAdmin",
  isNsfw: "nsfw",
  isPremium: "premium",
};

function adaptNewFormat(mod) {
  // detect the new object format: a plain object exposing a `handler` function
  // (and NOT already a callable plugin from the old format).
  if (typeof mod === "function") return mod;
  if (!mod || typeof mod !== "object" || typeof mod.handler !== "function") return mod;

  const def = mod;
  const run = def.handler;

  // the plugin "function" the handler will call(this, m, extra)
  const fn = async function (m, extra) {
    if (def.wait) m.reply(Config.wait);
    return run.call(this, m, extra);
  };

  // copy through every field, translating the is* aliases
  for (const [k, v] of Object.entries(def)) {
    if (k === "handler") continue;
    if (k in NEW_FORMAT_ALIASES) fn[NEW_FORMAT_ALIASES[k]] = v;
    else fn[k] = v;
  }
  // alias -> fold into command list; usage/description -> help text
  if (def.alias && Array.isArray(def.command)) {
    fn.command = [...def.command, ...[].concat(def.alias)].filter(Boolean);
  }
  if (!fn.help) {
    // only string commands make usable help text — a RegExp command (e.g.
    // /^(menu|help)$/i) can't be turned into a meaningful alias, so drop it.
    const cmds = [].concat(def.command || []).filter((c) => typeof c === "string");
    fn.help = def.usage ? cmds.map((c) => `${c} ${def.usage}`.trim()) : cmds;
  }
  return fn;
}

// Old format: command plugins default-export a function-with-props; event-only
// plugins expose named exports (before/all/…) with no default. New format:
// default-export an object with a `handler` (adapted above).
const normalizePlugin = (ns) => adaptNewFormat(ns && ns.default != null ? ns.default : ns);

/**
 * Import every plugin under `pluginsDir` into a sorted name->module map.
 * Load failures are logged via `logger` and skipped (one bad plugin won't take
 * the whole bot down).
 */
export async function loadPlugins(pluginsDir, logger = console) {
  const plugins = {};
  for (const file of walkPlugins(pluginsDir)) {
    try {
      const ns = await import(pathToFileURL(path.join(pluginsDir, file)).href);
      plugins[file] = normalizePlugin(ns);
    } catch (e) {
      logger.error(e);
    }
  }
  return Object.fromEntries(Object.entries(plugins).sort(([a], [b]) => a.localeCompare(b)));
}
