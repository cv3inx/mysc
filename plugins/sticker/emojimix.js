import fetch from "node-fetch";
import fs from "fs";
import { loadBaileys } from "../../lib/core/baileys.js";
import { sticker5 } from "../../lib/media/sticker.js";
let baileys;
let handler = async (m, { conn, text, args }) => {
  if (!baileys) baileys = await loadBaileys();
  const { MessageType } = baileys;
  if (!args[0]) throw "Contoh penggunaan:\n\n*.emojimix 🤨+😣*";
  try {
    let [emoji1, emoji2] = text.split`+`;
    let anu = await fetch(
      `https://api.betabotz.eu.org/api/emoji/emojimix?emoji1=${emoji1}&emoji2=${emoji2}&apikey=${Config.lann}`
    );
    let res = await anu.json();
    let stiker = await sticker5(
      res.result.results[0].media_formats.png_transparent.url,
      false,
      Config.packname,
      Config.author
    );
    await conn.sendFile(m.chat, stiker, "sticker.webp", "", m);
  } catch (e) {
    m.reply("*🚩 Emoji tidak support!*");
  }
};
handler.help = ["emojimix"];
handler.category = ["sticker"];
handler.command = /^(emojimix)$/i;
handler.limit = true;
export default handler;
