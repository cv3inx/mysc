// Resolve the identity / permission flags for an incoming message: who the
// sender is (owner/mods/premium) and their role in the group (admin/bot-admin),
// plus the group metadata and participant records the plugins need.

const toJid = (v) => String(v).replace(/[^0-9]/g, "") + "@s.whatsapp.net";
// just the digits — compares senders regardless of @lid / @s.whatsapp.net suffix
const toNum = (v) => String(v || "").replace(/[^0-9]/g, "");

/**
 * Resolve a sender to BOTH its phone-number digits and LID digits. WhatsApp v7
 * may deliver `m.sender` as an `@lid`, which never equals the phone number in
 * Config.owner — so we map it via the fork's findUserId (signal LID↔PN store)
 * and compare against both forms.
 */
async function senderNumbers(conn, jid) {
  const nums = new Set([toNum(jid)]);
  try {
    if (typeof conn.findUserId === "function") {
      const ids = await conn.findUserId(jid);
      if (ids?.phoneNumber) nums.add(toNum(ids.phoneNumber));
      if (ids?.lid) nums.add(toNum(ids.lid));
    }
  } catch {}
  // legacy cache fallback (conn.getJid resolves @lid → @s.whatsapp.net)
  try {
    if (jid.endsWith("@lid")) nums.add(toNum(conn.getJid(jid)));
  } catch {}
  nums.delete("");
  return nums;
}

/**
 * @param {object} conn  the bound socket (the handler's `this`)
 * @param {object} m      the parsed message
 * @returns flags + group context consumed by plugins
 */
export async function resolvePermissions(conn, m) {
  // owner digits to match against (bot's own number + every Config.owner entry)
  const ownerNums = new Set(
    [conn.user.jid, ...(Config.owner || [])].filter((v) => v != null).map(toNum)
  );
  ownerNums.delete("");
  const senderNums = await senderNumbers(conn, m.sender);
  const matchesAny = (set) => [...senderNums].some((n) => set.has(n));

  const isROwner = matchesAny(ownerNums);
  const isOwner = isROwner || m.fromMe;
  const modNums = new Set((Config.mods || []).map(toNum));
  const isMods = isOwner || matchesAny(modNums);

  const dbUser = global.db.data.users[m.sender] || {};
  const isPrems = isROwner || dbUser.premiumTime > 0 || dbUser.premium;

  const groupMetadata =
    (m.isGroup
      ? (conn.chats[m.chat] || {}).metadata || (await conn.groupMetadata(m.chat).catch(() => null))
      : {}) || {};
  const participants = (m.isGroup ? groupMetadata.participants : []) || [];

  const byJid = (jid) => participants.find((u) => (u.jid || u.phoneNumber || u.id) === jid) || {};
  const user = byJid(m.sender);
  const bot = byJid(conn.user.jid);

  const isRAdmin = user?.admin === "superadmin";
  const isAdmin = isRAdmin || user?.admin === "admin";
  const isBotAdmin = bot?.admin === "admin" || bot?.admin === "superadmin";

  return {
    isROwner,
    isOwner,
    isMods,
    isPrems,
    groupMetadata,
    participants,
    user,
    bot,
    isRAdmin,
    isAdmin,
    isBotAdmin,
  };
}
