const handler = async function (m, { conn, usedPrefix }) {
  let id = m.chat;
  conn.absen = conn.absen ? conn.absen : {};
  if (!(id in conn.absen))
    throw `_*Tidak ada absen berlangsung digrup ini!*_\n\n*${usedPrefix}mulaiabsen* - untuk memulai absen`;
  delete conn.absen[id];
  m.reply(`Done!`);
};
export default {
  command: /^(delete|hapus)absen$/i,
  category: ["absen"],
  isAdmin: true,
  isGroup: true,
  help: ["hapusabsen"],
  handler,
};
