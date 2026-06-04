const handler = async function (m, { conn }) {
  try {
    conn.reply(
      m.chat,
      `*Link Group:* ${await conn.getName(m.chat)}\n\nhttps://chat.whatsapp.com/` +
        (await conn.groupInviteCode(m.chat)) +
        `\n\n${conn.user.name}`,
      m
    );
  } catch {
    conn.reply(
      m.chat,
      `Jadikan @${conn.user.jid.split("@")[0]} sebagai admin untuk menggunakan perintah ini!`,
      m,
      {
        mentions: [conn.user.jid],
      }
    );
  }
};
export default {
  command: /^link(g(c)?ro?up)?$/i,
  category: ["group"],
  isAdmin: true,
  isGroup: true,
  help: ["linkgroup"],
  handler,
};
