import { loadBaileys } from "../../lib/core/baileys.js";
let baileys;
const handler = async function (m, { conn, text }) {
  if (!baileys) baileys = await loadBaileys();
  const { MessageType } = baileys;
  if (!text) {
    throw "Masukkan jumlah money yang ingin ditambahkan pada pengguna. Contoh: .addmoney @user 10";
  }
  conn.chatRead(m.chat);
  conn.sendMessage(m.chat, {
    react: {
      text: "🕒",
      key: m.key,
    },
  });
  let mentionedJid = m.mentionedJid[0];
  if (!mentionedJid) {
    throw "Tag pengguna yang ingin ditambahkan moneynya Contoh: .addmoney @user 10";
  }
  let pointsToAdd = parseInt(text.split(" ")[1]);
  if (isNaN(pointsToAdd)) {
    throw "Jumlah money yang dimasukkan harus berupa angka. Contoh: .addmoney @user 10";
  }
  let users = global.db.data.users;
  if (!users[mentionedJid]) {
    users[mentionedJid] = {
      money: 0,
      exp: 0,
      lastclaim: 0,
    };
  }
  users[mentionedJid].money += pointsToAdd;
  conn.reply(
    m.chat,
    `Berhasil menambahkan ${pointsToAdd} money untuk @${mentionedJid.split("@")[0]}.`,
    m,
    {
      mentions: [mentionedJid],
    }
  );
};
export default {
  command: /^addmoney$/i,
  category: ["xp"],
  isOwner: true,
  help: ["addmoney @user <jumlah money>"],
  handler,
};
