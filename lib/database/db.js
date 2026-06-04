// Database helpers: apply default field values to user / chat / memgc records.
//
// This replaces the ~900-line inline initializer that used to live in
// handler.js. Defaults live declaratively in lib/schema.js; the fillers below
// reproduce the original semantics:
//   - numeric defaults are (re)applied whenever the current value is not a
//     number (so a missing or corrupted number is healed),
//   - string / boolean / object defaults are applied only when the key is
//     absent (so user-set values are preserved).

import { userDefaults, chatDefaults, memgcDefaults } from "./schema.js";

const isNumber = (x) => typeof x === "number" && !isNaN(x);

// Fill `target` in-place from a defaults map, matching the old per-type rules.
function fillDefaults(target, defaults) {
  for (const key in defaults) {
    const def = defaults[key];
    if (typeof def === "number") {
      if (!isNumber(target[key])) target[key] = def;
    } else if (!(key in target)) {
      // strings, booleans, and (shallow) object/array defaults
      target[key] = def && typeof def === "object" ? structuredClone(def) : def;
    }
  }
  return target;
}

/**
 * Ensure global.db.data.users[jid] exists and has every default field.
 * `getName` is awaited only for brand-new, unregistered users.
 */
export async function ensureUser(db, jid, getName) {
  if (typeof db.users[jid] !== "object" || db.users[jid] === null) db.users[jid] = {};
  const user = db.users[jid];
  fillDefaults(user, userDefaults);
  if (!("registered" in user)) user.registered = false;
  if (!user.registered && !("name" in user) && typeof getName === "function") {
    user.name = await getName(jid);
  }
  return user;
}

/** Ensure global.db.data.chats[jid] exists and has every default field. */
export function ensureChat(db, jid) {
  if (typeof db.chats[jid] !== "object" || db.chats[jid] === null) db.chats[jid] = {};
  return fillDefaults(db.chats[jid], chatDefaults);
}

/** Ensure the per-group member record (chats[chat].memgc[sender]) exists. */
export function ensureMemgc(db, chat, sender) {
  const c = db.chats[chat] || (db.chats[chat] = {});
  if (typeof c.memgc !== "object" || c.memgc === null) c.memgc = {};
  if (typeof c.memgc[sender] !== "object" || c.memgc[sender] === null) c.memgc[sender] = {};
  return fillDefaults(c.memgc[sender], memgcDefaults);
}
