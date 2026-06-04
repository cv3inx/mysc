import fetch from "node-fetch";
import uploader from "../../lib/media/uploadImage.js";
const handler = async function (m, { conn, command, usedPrefix }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/image/g.test(mime) && !/webp/g.test(mime)) {
    let buffer = await q.download();
    await m.reply(Config.wait);
    try {
      let media = await uploader(buffer);
      let api = await fetch(
        api.url("/tools/nsfw-detect", {
          url: media,
        })
      );
      let response = await api.json();
      if (response.status) {
        let { labelName, labelId, confidence } = response.result;
        let capt;
        capt = `乂 *N S F W D E T E C T O R*\n\n`;
        capt += `◦ *Label Name* : ${labelName}\n`;
        capt += `◦ *Label Id* : ${labelId}\n`;
        capt += `◦ *Confidence* : ${confidence}\n`;
        m.reply(capt);
      }
    } catch (err) {
      throw `${Config.eror}`;
    }
  } else {
    throw `Reply image with command ${usedPrefix + command}`;
  }
};
export default {
  command: /^(nsfwdetector|nsfwdetecd)$/i,
  category: ["tools"],
  limit: 1,
  isGroup: true,
  help: ["nsfwdetector"],
  handler,
};
