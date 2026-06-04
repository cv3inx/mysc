const handler = async function (m, { teks, conn, isOwner, isAdmin, args, command }) {
  if (m.isBaileys) return;
  if (!(isAdmin || isOwner)) {
    global.dfail("admin", m, conn);
    throw false;
  }
  let ownerGroup = m.chat.split`-`[0] + "@s.whatsapp.net";
  if (m.quoted) {
    if (m.quoted.sender === ownerGroup || m.quoted.sender === conn.user.jid) return;
    let usr = m.quoted.sender;
    await conn.groupParticipantsUpdate(m.chat, [usr], "demote");
    m.reply(`Sukses demote @${usr.split("@")[0]}!`, null, {
      mentions: [usr],
    });
    return;
  }
  if (!m.mentionedJid[0]) throw `Tag siapa yang ingin diturunkan jabatannya?`;
  let users = m.mentionedJid.filter((u) => !(u == ownerGroup || u.includes(conn.user.jid)));
  for (let user of users) {
    if (user.endsWith("@s.whatsapp.net")) {
      await conn.groupParticipantsUpdate(m.chat, [user], "demote");
      m.reply(`Sukses ${command} @${user.split("@")[0]}!`, null, {
        mentions: [user],
      });
    }
  }
};
export default {
  command: /^(demo?te|\↓)$/i,
  category: ["group", "owner"],
  isBotAdmin: true,
  isAdmin: true,
  isGroup: true,
  fail: null,
  help: ["demote @user"],
  handler,
};
