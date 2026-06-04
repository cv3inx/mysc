import { sticker5 } from "../../lib/media/sticker.js";
import fs from "fs";
import fetch from "node-fetch";
const handler = async function (m, { conn, args, text, usedPrefix, command }) {
  const packname = Config.packname;
  const author = Config.author;
  text = text
    ? text
    : m.quoted && m.quoted.text
      ? m.quoted.text
      : m.quoted && m.quoted.caption
        ? m.quoted.caption
        : m.quoted && m.quoted.description
          ? m.quoted.description
          : "";
  if (!text) throw `Example : ${usedPrefix + command} Lagi Ruwet`;
  let res;
  var error = fs.readFileSync(`./media/sticker/emror.webp`);
  try {
    if (command === "attp") {
      res = api.url("/maker/attp", {
        text: text.substring(0, 151),
      });
      let fetchResult = await fetch(res);
      let imageBuffer = await fetchResult.arrayBuffer().then(Buffer.from);
      let stiker = await sticker5(imageBuffer, null, packname, author, ["🎨"]);
      if (stiker) {
        await conn.sendFile(m.chat, stiker, "sticker.webp", "", m);
      } else {
        throw new Error("Pembuatan stiker gagal");
      }
    } else if (command === "ttp") {
      res = api.url("/maker/ttp", {
        text: text.substring(0, 151),
      });
      let fetchResult = await fetch(res);
      let imageBuffer = await fetchResult.arrayBuffer().then(Buffer.from);
      let stiker = await sticker5(imageBuffer, null, packname, author, ["🎨"]);
      if (stiker) {
        await conn.sendFile(m.chat, stiker, "sticker.webp", "", m);
      } else {
        throw new Error("Pembuatan stiker gagal");
      }
    } else if (command === "brat") {
      res = api.url("/maker/brat", {
        text: text.substring(0, 151),
      });
      let fetchResult = await fetch(res);
      let imageBuffer = await fetchResult.arrayBuffer().then(Buffer.from);
      let stiker = await sticker5(imageBuffer, null, packname, author, ["🎨"]);
      if (stiker) {
        await conn.sendFile(m.chat, stiker, "sticker.webp", "", m);
      } else {
        throw new Error("Pembuatan stiker gagal");
      }
    } else if (command === "bratvideo") {
      res = api.url("/maker/brat-video", {
        text: text.substring(0, 151),
      });
      await conn.sendVideoAsSticker(m.chat, res, m, {
        packname: packname,
        author: author,
      });
    }
  } catch (e) {
    console.error("Error:", e);
    await conn.sendFile(m.chat, error, "error.webp", "", m);
  }
};
export default {
  command: ["attp", "ttp", "brat", "bratvideo"],
  category: ["sticker"],
  limit: true,
  isGroup: false,
  help: ["attp", "ttp", "brat", "bratvideo"],
  handler,
};
