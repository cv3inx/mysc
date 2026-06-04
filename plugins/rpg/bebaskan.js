const handler = async function (m, { conn, text }) {
  if (!text) throw "• *Contoh :* .bebaskan 62×××";
  let who;
  if (m.isGroup) who = m.mentionedJid[0];
  else who = m.chat;
  if (!who) throw "Tag orang yang ingin dibebaskan dari penjara";
  let users = global.db.data.users;

  // Mengecek pekerjaan pengguna yang meminta untuk membebaskan
  if (users[m.sender].job !== "polisi")
    throw "Anda harus menjadi polisi untuk melakukan tindakan ini.";
  users[who].jail = false;
  conn.sendMessage(m.chat, {
    react: {
      text: "☑️",
      key: m.key,
    },
  });
};
export default {
  command: /^bebaskan$/i,
  category: ["rpg"],
  isOwner: false,
  isAdmin: false,
  rpg: true,
  help: ["bebaskan"],
  handler,
};
