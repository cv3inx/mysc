/*di bawah ini buat pp biasa non panjang pilih salah satu*/
// const jimp = require('jimp');

const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (/image/.test(mime)) {
    try {
      let img = await q.download();
      let noBot = conn.user.jid;
      if (!img) throw "Gambar tidak ditemukan";
      await conn.updateProfilePicture(noBot, img);
      m.reply("ppbot berhasil di ganti");
    } catch (e) {
      console.log(e);
      m.reply(`Terjadi kesalahan, coba lagi nanti.`);
    }
  } else throw `kirim/balas gambar dengan caption *${usedPrefix + command}*`;
};
export default {
  command: /^(setppbot)$/i,
  category: ["adminry"],
  isROwner: true,
  help: ["setppbot"].map((v) => v + " <caption / reply image>"),
  handler,
};
