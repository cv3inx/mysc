import fetch from "node-fetch";
import uploader from "../../lib/media/uploadFile.js";
const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/webp/.test(mime)) {
    let buffer = await q.download();
    await m.reply(Config.wait);
    try {
      let media = await uploader(buffer);
      let json;
      if (command === "togif") {
        json = await (
          await fetch(
            api.url("/tools/webp2mp4", {
              url: media,
            })
          )
        ).json();
      } else if (command === "toimg") {
        json = await (
          await fetch(
            api.url("/tools/webp2png", {
              url: media,
            })
          )
        ).json();
      }
      await conn.sendFile(m.chat, json.result, null, "*DONE*", m);
    } catch (err) {
      throw err;
    }
  } else {
    throw `Reply sticker with command ${usedPrefix + command}`;
  }
};
export default {
  command: /^(toimg|togif)$/i,
  category: ["tools"],
  limit: true,
  help: ["toimg", "togif"],
  handler,
};
