import fetch from "node-fetch";
import uploader from "../../lib/media/uploadFile.js";
const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/video/.test(mime)) {
    let buffer = await q.download();
    await m.reply(Config.wait);
    try {
      let media = await uploader(buffer);
      let json = await (
        await fetch(
          api.url("/tools/video2audio", {
            url: media,
          })
        )
      ).json();
      await conn.sendFile(m.chat, json.result, "audio.mp3", "*DONE*", m);
    } catch (err) {
      throw Config.eror;
    }
  } else throw `Reply video with command ${usedPrefix + command}`;
};
export default {
  command: ["video2audio", "tomp3", "toaudio"],
  category: ["tools"],
  limit: true,
  help: ["video2audio", "tomp3", "toaudio"],
  handler,
};
