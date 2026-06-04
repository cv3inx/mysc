import fs from "fs";
import fetch from "node-fetch";
const handler = async function (m, { conn, command, usedPrefix, text }) {
  if (!text) throw `Kirim prompt dengan cara ${usedPrefix + command} <prompt>`;
  let apiUrl = api.url("/search/openai-image", {
    text: text,
  });
  let res = await fetch(apiUrl);
  if (!res.ok) throw "Gagal mengambil gambar dari API";
  let buffer = await res.arrayBuffer().then(Buffer.from);
  let filePath = "./tmp/tmp-sticker.png";
  fs.writeFileSync(filePath, buffer);
  m.reply(Config.stiker_wait);
  let encmedia = await conn.sendImageAsSticker(m.chat, buffer, m, {
    packname: Config.packname,
    author: Config.author,
  });
  await fs.unlinkSync(encmedia);
  await fs.unlinkSync(filePath);
};
export default {
  command: /^(aistiker|ai?s|aisticker|stickerai)$/i,
  category: ["sticker"],
  limit: true,
  help: ["aistiker <prompt>"],
  handler,
};
const isUrl = (text) => {
  return text.match(
    new RegExp(
      /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)(jpe?g|gif|png|mp4)/,
      "gi"
    )
  );
};
