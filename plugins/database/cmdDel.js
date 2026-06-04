const handler = async function (m, { conn, usedPrefix, text, command }) {
  let hash = text;
  if (m.quoted && m.quoted.fileSha256) hash = m.quoted.fileSha256.toString("hex");
  if (!hash) throw `Tidak ada hash`;
  let sticker = global.db.data.sticker;
  if (sticker[hash] && sticker[hash].locked)
    throw "Kamu tidak memiliki izin untuk menghapus perintah stiker ini";
  delete sticker[hash];
  m.reply(`Berhasil!`);
};
export default {
  command: ["delcmd"],
  category: ["database", "premium"],
  isPremium: true,
  help: ["cmd"].map((v) => "del" + v + " <teks>"),
  handler,
};
