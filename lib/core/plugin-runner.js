// Helpers for matching a plugin's prefix against message text and for checking
// whether the sender is allowed to run a matched command. Extracted from the
// monolithic handler so the gate logic is testable and readable.

import { dfail } from "../utils/messages.js";

const str2Regex = (str) => str.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");

// A plain-string prefix like "./#" means "any ONE of these chars at the start"
// (a char class), NOT the literal substring "./#". Build /^[./#]/ from it so
// `.menu`, `/menu`, `#menu` all match. A single-char string ("." ) still works.
const stringPrefixToRegex = (str) =>
  new RegExp("^[" + [...new Set(str.split(""))].map((c) => str2Regex(c)).join("") + "]");

/**
 * Match `text` against a plugin's prefix (RegExp | string | array of either,
 * falling back to the global prefix). Returns [matchArray, regex] or undefined.
 */
export function matchPrefix(plugin, text, conn) {
  const prefix = plugin.customPrefix || conn.prefix || Config.prefix;
  const candidates =
    prefix instanceof RegExp
      ? [[prefix.exec(text), prefix]]
      : Array.isArray(prefix)
        ? prefix.map((p) => {
            const re = p instanceof RegExp ? p : stringPrefixToRegex(p);
            return [re.exec(text), re];
          })
        : typeof prefix === "string"
          ? [[stringPrefixToRegex(prefix).exec(text), stringPrefixToRegex(prefix)]]
          : [[[], new RegExp()]];
  return candidates.find((p) => p[1]);
}

/** Does `command` match this plugin's `command` spec (RegExp | string | array)? */
export function commandMatches(plugin, command) {
  const spec = plugin.command;
  if (spec instanceof RegExp) return spec.test(command);
  if (Array.isArray(spec))
    return spec.some((cmd) => (cmd instanceof RegExp ? cmd.test(command) : cmd === command));
  if (typeof spec === "string") return spec === command;
  return false;
}

/**
 * Run every access gate for a matched command. Calls fail(type, m, conn) for
 * the first failing gate and returns false; returns true when all gates pass.
 * Mirrors the original ordering exactly.
 */
export function checkAccess(plugin, m, conn, flags) {
  const { isROwner, isOwner, isMods, isPrems, isAdmin, isBotAdmin } = flags;
  const fail = plugin.fail || dfail;
  const chat = global.db.data.chats[m.chat] || {};

  const deny = (type) => {
    fail(type, m, conn);
    return false;
  };

  if (plugin.rowner && plugin.owner && !(isROwner || isOwner)) return deny("owner");
  if (plugin.rpg && !chat.rpg) return deny("rpg");
  if (plugin.nsfw && !chat.nsfw) return deny("nsfw");
  if (plugin.rowner && !isROwner) return deny("rowner");
  if (plugin.owner && !isOwner) return deny("owner");
  if (plugin.mods && !isMods) return deny("mods");
  if (plugin.premium && !isPrems) return deny("premium");
  if (plugin.group && !m.isGroup) return deny("group");
  else if (plugin.botAdmin && !isBotAdmin) return deny("botAdmin");
  else if (plugin.admin && !isAdmin) return deny("admin");
  if (plugin.private && m.isGroup) return deny("private");

  return true;
}
