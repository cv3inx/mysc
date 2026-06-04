import uploadImage from "../../lib/media/uploadImage.js";
import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (!/image\/(jpe?g|png)/.test(mime)) {
    throw `Balas gambar atau kirim gambar dengan caption *${usedPrefix + command}*`;
  }
  await m.reply("Sedang memproses gambar Anda...");
  try {
    let img = await q.download();
    let mediaUrl = await uploadImage(img, "true");
    if (!mediaUrl) throw "Gagal mengunggah gambar.";
    const apiUrl = api.url("/maker/tofigurev2", {
      url: mediaUrl,
    });
    let res = await fetch(apiUrl);
    if (!res.ok) {
      let errorText = await res.text();
      throw `Gagal memproses gambar di API. Status: ${res.status}. Pesan: ${errorText}`;
    }
    let imageBuffer = await res.arrayBuffer().then(Buffer.from);
    await conn.sendFile(m.chat, imageBuffer, "figure.jpg", "Ini hasilnya!", m);
  } catch (e) {
    console.error(e);
    m.reply(`Terjadi kesalahan: ${e.message}`);
  }
};
export default {
  command: /^(tofigure2)$/i,
  category: ["maker", "tools"],
  help: ["tofigure2"],
  handler,
};
