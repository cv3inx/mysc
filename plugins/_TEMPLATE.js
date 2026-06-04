/**
 * Plugin template (new object format).
 *
 * Copy this file, fill in the fields, and drop it in the right category folder.
 * The loader (lib/core/plugin-loader.js) adapts this object to the internal
 * shape the handler expects — the is* flags map to the old owner/group/admin/…
 * gates, and `wait: true` auto-sends Config.wait before your handler runs.
 *
 * NOTE: this file name starts with "_" and exports no `command`, so it is
 * loaded but never matches anything — it's inert documentation, safe to keep.
 */
export default {
  // — Identity —
  command: ["example", "contoh"], // string[] (or a RegExp for advanced matching)
  alias: [], // extra trigger words, merged into command
  usage: "<query>", // shown in menu, e.g. "<url>" / "@tag" / ""
  description: "Deskripsi singkat fitur ini.",
  category: ["fun"], // menu category

  // — Access control (all optional, default false unless noted) —
  limit: true, // counts against the user's daily limit
  premium: false, // premium users only
  isOwner: false, // bot owner only
  isROwner: false, // real owner only (number in Config.owner, not fromMe)
  isMods: false, // moderators
  isBotAdmin: false, // bot must be group admin
  isAdmin: false, // sender must be group admin
  isGroup: false, // group chats only
  isPrivate: false, // private chats only
  isNsfw: false, // only in groups with nsfw enabled
  register: false, // user must be registered (.daftar)
  wait: true, // auto-reply Config.wait before running

  // — Handler —
  // Use a regular function (not arrow) so `this` is the bound socket (conn).
  handler: async function (m, { conn, text, args, usedPrefix, command }) {
    try {
      if (!text) throw `Contoh: ${usedPrefix + command} halo`;
      // ... do work, e.g.:
      // const res = await api.get("/some/endpoint", { query: text });
      await m.reply(text);
    } catch (e) {
      console.error(`[${this.command}]`, e?.message || e);
      throw Config.eror;
    }
  },
};
