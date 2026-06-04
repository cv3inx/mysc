import { format } from "util";
import __wpx from "node-webpmux";
const { Image } = __wpx;
const handler = async function (m) {
  if (!m.quoted) return m.reply("Tag stiker nya!");
  if (/sticker/.test(m.quoted.mtype)) {
    var gambar = new Image();
    await gambar.load(await m.quoted.download());
    m.reply(format(JSON.parse(gambar.exif.slice(22).toString())));
  }
};
export default {
  command: ["getexif"],
  category: ["sticker"],
  help: ["getexif"],
  handler,
};
