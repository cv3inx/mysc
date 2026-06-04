import uploadImage from "../../lib/media/uploadImage.js";
import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  var q = m.quoted ? m.quoted : m;
  var mime = q.mimetype || q.mediaType || "";
  if (/image/g.test(mime) && !/webp/g.test(mime)) {
    await conn.reply(m.chat, Config.wait, m);
    try {
      const img = await q.download?.();
      let out = await uploadImage(img);
      let old = new Date();
      let res = await fetch(
        api.url("/search/agedetect", {
          url: out,
        })
      );
      let convert = await res.json();
      let txt = `*乂 A G E   D E T E C T I O N:*\n\n`;
      txt += `◦ *Score:* ${convert.result.score} \n`;
      txt += `◦ *Age:* ${convert.result.age} \n`;
      txt += `◦ *Gender:* ${convert.result.gender} \n`;
      txt += `◦ *Expression:* ${convert.result.expression} \n`;
      txt += `◦ *Face Shape:* ${convert.result.faceShape} \n`;
      txt += `\n`;
      await conn.sendFile(m.chat, out, "age.png", txt, m);
    } catch (e) {
      console.log(e);
      m.reply(`[ ! ] Identifikasi Wajah Gagal.`);
    }
  } else {
    m.reply(
      `Kirim gambar dengan caption *${usedPrefix + command}* atau tag gambar yang sudah dikirim`
    );
  }
};
export default {
  command: ["age", "agedetect", "agedetector"],
  category: ["tools"],
  limit: true,
  isPremium: false,
  help: ["age", "agedetect", "agedetector"],
  handler,
};
