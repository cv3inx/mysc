// Resolve the identity / permission flags for an incoming message: who the
// sender is (owner/mods/premium) and their role in the group (admin/bot-admin),
// plus the group metadata and participant records the plugins need.

const toJid = (v) => String(v).replace(/[^0-9]/g, "") + "@s.whatsapp.net";

/**
 * @param {object} conn  the bound socket (the handler's `this`)
 * @param {object} m      the parsed message
 * @returns flags + group context consumed by plugins
 */
export async function resolvePermissions(conn, m) {
  const ownerJids = [conn.user.jid, ...(Config.owner || [])].filter((v) => v != null).map(toJid);
  const senderJid = m.sender.endsWith("@lid")
    ? toJid(conn.getJid(m.sender) || m.sender)
    : toJid(m.sender);

  const isROwner = ownerJids.includes(senderJid);
  const isOwner = isROwner || m.fromMe;
  const isMods = isOwner || Config.mods.map(toJid).includes(m.sender);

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
