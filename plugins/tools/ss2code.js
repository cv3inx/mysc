import fetch from "node-fetch";
import uploadImage from "../../lib/media/uploadImage.js";
const handler = async function (m, { conn, usedPrefix, command }) {
  var q = m.quoted ? m.quoted : m;
  var mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/image/g.test(mime) && !/webp/g.test(mime)) {
    try {
      await conn.reply(m.chat, Config.wait, m);
      const img = await q.download?.();
      let out = await uploadImage(img);
      let res = await fetch(
        api.url("/tools/ss2code", {
          url: out,
        })
      );
      let json = await res.json();
      await m.reply(json.result);
    } catch (e) {
      console.log(e);
      m.reply(`[ ! ] Identifikasi Code gagal.`);
    }
  } else {
    m.reply(
      `Kirim gambar dengan caption *${usedPrefix + command}* atau tag gambar yang sudah dikirim`
    );
  }
};
export default {
  command: ["ss2code"],
  category: ["tools"],
  limit: true,
  isPremium: false,
  help: ["ss2code"],
  handler,
};
