import uploadImage from "../../lib/media/uploadImage.js";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  let [atas, bawah] = text.split`|`;
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (!mime)
    throw `balas gambar dengan perintah\n\n${usedPrefix + command} <${atas ? atas : "teks atas"}>|<${bawah ? bawah : "teks bawah"}>`;
  if (!/image\/(jpe?g|png)/.test(mime)) throw `_*Mime ${mime} tidak didukung!*_`;
  let img = await q.download();
  let url = await uploadImage(img, "true");
  let meme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas ? atas : "")}/${encodeURIComponent(bawah ? bawah : "")}.png?background=${url}`;
  conn.sendImageAsSticker(m.chat, meme, m, {
    packname: Config.packname,
    author: Config.author,
  });
};
export default {
  command: /^(s(tic?ker)?me(me)?)$/i,
  category: ["sticker"],
  limit: false,
  help: ["stickermeme <teks>|<teks>"],
  handler,
};
