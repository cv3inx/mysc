import fetch from "node-fetch";
import uploader from "../../lib/media/uploadFile.js";
const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/audio/.test(mime)) {
    let buffer = await q.download();
    await m.reply(Config.wait);
    try {
      let fileSizeLimit = 5 * 1024 * 1024;
      if (buffer.length > fileSizeLimit) {
        throw "Ukuran media tidak boleh melebihi 5MB";
      }
      let media = await uploader(buffer);
      let response = await fetch(
        api.url("/tools/voiceremover", {
          url: media,
        })
      );
      let res = await response.json();
      if (!res.status) {
        throw null;
      }
      if (command === "vocalremover") {
        await conn.sendMessage(
          m.chat,
          {
            audio: {
              url: res.result.instrumental_path,
            },
            mimetype: "audio/mpeg",
          },
          {
            quoted: m,
          }
        );
      } else if (command === "instrumenremover") {
        await conn.sendMessage(
          m.chat,
          {
            audio: {
              url: res.result.vocal_path,
            },
            mimetype: "audio/mpeg",
          },
          {
            quoted: m,
          }
        );
      }
    } catch (e) {
      throw "*[INTERNAL SERVER ERROR!]*";
    }
  } else {
    await m.reply(`Reply *audio* with command ${usedPrefix + command}`);
  }
};
export default {
  command: ["vocalremover", "instrumenremover"],
  category: ["tools"],
  limit: true,
  help: ["vocalremover", "instrumenremover"],
  handler,
};
