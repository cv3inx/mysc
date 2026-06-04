import uploadImage from "../../lib/media/uploadImage.js";
import { loadBaileys } from "../../lib/core/baileys.js";
import { sticker } from "../../lib/media/sticker.js";
let baileys;
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!baileys) baileys = await loadBaileys();
  const { MessageType } = baileys;
  let [atas, bawah] = text.split`|`;
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (!mime)
    throw `balas gambar dengan perintah\n\n${usedPrefix + command} <${atas ? atas : "teks atas"}>|<${bawah ? bawah : "teks bawah"}>`;
  if (!/image\/(jpe?g|png)/.test(mime)) throw `_*Mime ${mime} tidak didukung!*_`;
  let img = await q.download();
  let url = await uploadImage(img, "true");
  meme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas ? atas : "")}/${encodeURIComponent(bawah ? bawah : "")}.png?background=${url}`;
  try {
    let stiker = await sticker(null, meme, Config.packname, Config.author);
    await conn.sendFile(m.chat, stiker, {
      quoted: m,
    });
  } catch (e) {
    m.reply("gagal membuat stiker, Mencoba Mengirim gambar");
    await conn.sendFile(
      m.chat,
      meme,
      "image.png",
      "JADIKAN STIKER SECARA MANUAL DENGAN MENGETIK .S",
      m
    );
  }
};
handler.help = ["smim <teks atas>|<teks bawah>"];
handler.category = ["sticker"];
handler.command = /^(smim)$/i;
handler.limit = false;
export default handler;
