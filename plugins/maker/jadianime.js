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
        api.url("/maker/jadianime", {
          url: out,
        })
      );
      let convert = await res.json();
      if (!convert.result || !convert.result.img_1 || !convert.result.img_2) {
        return m.reply("[ ! ] Gagal mendapatkan hasil.");
      }
      let img1 = await fetch(convert.result.img_1).then((res) =>
        res.arrayBuffer().then(Buffer.from)
      );
      let img2 = await fetch(convert.result.img_2).then((res) =>
        res.arrayBuffer().then(Buffer.from)
      );
      await conn.sendMessage(
        m.chat,
        {
          image: img1,
          caption: `🍟 *Fetching:* ${(new Date() - old) * 1} ms\n*Style:* Anime 2D`,
        },
        {
          quoted: m,
        }
      );
      await conn.sendMessage(
        m.chat,
        {
          image: img2,
          caption: `🍟 *Fetching:* ${(new Date() - old) * 1} ms\n*Style:* Anime 3D`,
        },
        {
          quoted: m,
        }
      );
    } catch (e) {
      console.error(e);
      m.reply("[ ! ] Terjadi kesalahan saat memproses gambar.");
    }
  } else {
    m.reply(
      `Kirim gambar dengan caption *${usedPrefix + command}* atau tag gambar yang sudah dikirim.`
    );
  }
};
export default {
  command: ["toanime", "jadianime"],
  category: ["maker"],
  limit: true,
  isPremium: false,
  help: ["jadianime"],
  handler,
};
