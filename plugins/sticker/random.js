import { sticker5 } from "../../lib/media/sticker.js";
const handler = async function (m, { conn, command }) {
  var error = `https://telegra.ph/file/12141dd462ecabeed1347.png`;
  try {
    if (command == "dinokuning" || command == "sdino") {
      const res = api.url("/sticker/dinokuning");
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "patrick" || command == "spatrick") {
      const res = api.url("/sticker/patrick");
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "spongebob" || command == "sspongebob") {
      const res = api.url("/sticker/spongebob");
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "doge" || command == "sdoge") {
      const res = api.url("/sticker/doge");
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "manusialidi" || command == "smanusialidi") {
      const res = api.url("/sticker/manusialidi");
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    }
  } catch (e) {
    console.log(e);
    await conn.sendFile(m.chat, error, "error.webp", "", m);
  }
};
export default {
  command: [
    "dinokuning",
    "patrick",
    "spongebob",
    "doge",
    "manusialidi",
    "sdino",
    "spatrick",
    "sspongebob",
    "sdoge",
    "smanusialidi",
  ],
  category: ["sticker"],
  limit: true,
  help: [
    "dinokuning",
    "patrick",
    "spongebob",
    "doge",
    "manusialidi",
    "sdino",
    "spatrick",
    "sspongebob",
    "sdoge",
    "smanusialidi",
  ],
  handler,
};
