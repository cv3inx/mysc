import fetch from "node-fetch";
import uploadImage from "../../lib/media/uploadImage.js";
const handler = async function (m, { conn, usedPrefix, command }) {
  try {
    const q = m.quoted ? m.quoted : m;
    const mime = (q.msg || q).mimetype || q.mediaType || "";
    if (/^image/.test(mime) && !/webp/.test(mime)) {
      const img = await q.download();
      const out = await uploadImage(img);
      m.reply(Config.wait);
      if (command === "hd") {
        const api = await fetch(
          api.url("/tools/remini", {
            url: out,
          })
        );
        const image = await api.json();
        const { url } = image;
        conn.sendFile(m.chat, url, null, Config.wm, m);
      } else if (command === "hd2") {
        try {
          const api = await fetch(
            api.url("/tools/remini-v2", {
              url: out,
            })
          );
          const response = await api.text();
          let image;
          try {
            image = JSON.parse(response);
          } catch (error) {
            console.error(`parse: ${error}`);
            return;
          }
          const { url } = image;
          conn.sendFile(m.chat, url, null, Config.wm, m);
        } catch (error) {
          throw error;
        }
      } else if (command === "hd3") {
        const api = await fetch(
          api.url("/tools/remini-v3", {
            url: out,
            resolusi: "4",
          })
        );
        const image = await api.json();
        const url = image.url;
        conn.sendFile(m.chat, url, null, Config.wm, m);
      } else if (command === "removebg" || command === "nobg") {
        const api = await fetch(
          api.url("/tools/removebg", {
            url: out,
          })
        );
        const image = await api.json();
        const url = image.url;
        conn.sendFile(m.chat, url, null, Config.wm, m);
      }
    } else {
      m.reply(
        `Kirim gambar dengan caption *${usedPrefix + command}* atau tag gambar yang sudah dikirim.`
      );
    }
  } catch (e) {
    console.error(e);
    throw `🚩 *Server Error*`;
  }
};
export default {
  command: ["hd", "hd2", "hd3", "removebg", "nobg"],
  category: ["tools"],
  limit: false,
  isPremium: false,
  help: ["hd", "hd2", "hd3", "removebg", "nobg"],
  handler,
};
