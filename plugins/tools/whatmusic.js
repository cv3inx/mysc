import fetch from "node-fetch";
import uploader from "../../lib/media/uploadFile.js";
let handler = async (m, { conn, usedPrefix, command }) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/video|audio/.test(mime)) {
    let buffer = await q.download();
    await m.reply(Config.wait);
    try {
      let media = await uploader(buffer);
      let json = await (
        await fetch(
          `https://api.betabotz.eu.org/api/tools/whatmusic?url=${media}&apikey=${Config.lann}`
        )
      ).json();
      conn.sendMessage(
        m.chat,
        {
          text: json.result,
        },
        {
          quoted: m,
        }
      );
    } catch (err) {
      throw `${Config.eror}`;
    }
  } else throw `Reply audio/video with command ${usedPrefix + command}`;
};
handler.help = ["whatmusic"];
handler.category = ["tools"];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
export default handler;
