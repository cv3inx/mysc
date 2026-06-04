const handler = async function (m, { conn, usedPrefix }) {
  let user = global.db.data.users[m.sender];
  let buah = `GUDANG BUAH

🍌 ${user.pisang} Pisang
🍇 ${user.anggur} Anggur 
🥭 ${user.mangga} Mangga
🍊 ${user.jeruk} Jeruk
🍎 ${user.apel} Apel

Gunakan Command ${usedPrefix}sell Untuk Menjual Buah !`;
  conn.reply(m.chat, buah, m);
};
export default {
  command: /^(buah|listbuah)$/i,
  category: ["rpg"],
  rpg: true,
  help: ["buah"],
  handler,
};
