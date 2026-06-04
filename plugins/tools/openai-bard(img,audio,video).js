import fetch from "node-fetch";
import uploader from "../../lib/media/uploadImage.js";
import uploadFile from "../../lib/media/uploadFile.js";
const handler = async function (m, { conn, text, command, usedPrefix }) {
  if (!text) throw `Reply media with text\nExample: ${usedPrefix + command} what is this?`;
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  let media, urlAPI;
  await m.reply(Config.wait);
  try {
    if (/image/g.test(mime) && !/webp/g.test(mime)) {
      let buffer = await q.download();
      media = await uploader(buffer);
      urlAPI = api.url("/search/bard-img", {
        url: media,
        text: text,
      });
    } else if (/video/g.test(mime)) {
      if (q.seconds > 60) throw "Maximum video duration is 60 seconds!";
      let buffer = await q.download();
      media = await uploadFile(buffer);
      urlAPI = api.url("/search/bard-video", {
        url: media,
        text: text,
      });
    } else if (/audio/g.test(mime)) {
      let buffer = await q.download();
      media = await uploadFile(buffer);
      urlAPI = api.url("/search/bard-audio", {
        url: media,
        text: text,
      });
    } else {
      throw `Reply image/video/audio with command ${usedPrefix + command} your_question`;
    }
    let json = await (await fetch(urlAPI)).json();
    if (json.status && json.result) {
      conn.sendMessage(
        m.chat,
        {
          text: json.result,
        },
        {
          quoted: m,
        }
      );
    } else {
      throw "Failed to get response from Bard";
    }
  } catch (err) {
    console.error(err);
    throw `${Config.eror}\n\nDetails: ${err.message}`;
  }
};
export default {
  command: /^(bardimg|bardimage|bardvideo|bardaudio)$/i,
  category: ["tools"],
  limit: true,
  help: ["bardimg", "bardimage", "bardvideo", "bardaudio"],
  handler,
};
