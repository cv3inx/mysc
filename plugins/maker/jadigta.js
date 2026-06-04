import uploadImage from "../../lib/media/uploadImage.js";
import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  var q = m.quoted ? m.quoted : m;
  var mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/image/g.test(mime) && !/webp/g.test(mime)) {
    await conn.reply(m.chat, Config.wait, m);
    try {
      const img = await q.download?.();
      let out = await uploadImage(img);
      let old = new Date();
      let res = await fetch(
        api.url("/maker/jadigta", {
          url: out,
        })
      );
      let convert = await res.json();
      let buff = await fetch(convert.result).then((result) =>
        result.arrayBuffer().then(Buffer.from)
      );
      await conn.sendMessage(
        m.chat,
        {
          image: buff,
          caption: `🍟 *Fetching* : ${(new Date() - old) * 1} ms`,
        },
        {
          quoted: m,
        }
      );
    } catch (e) {
      console.log(e);
      m.reply(`[ ! ] Identifikasi Gagal.`);
    }
  } else {
    m.reply(
      `Kirim gambar dengan caption *${usedPrefix + command}* atau tag gambar yang sudah dikirim`
    );
  }
};
export default {
  command: ["jadigta", "togta"],
  category: ["maker"],
  limit: true,
  isPremium: false,
  help: ["jadigta", "togta"],
  handler,
};
