import { sticker5 } from "../../lib/media/sticker.js";
const handler = async function (m, { conn, command, text, usedPrefix }) {
  if (!text) throw `🚩 *Contoh:* ${usedPrefix + command} 🗿`;
  await conn.reply(m.chat, Config.wait, m);
  try {
    if (command == "stikapple") {
      const res = api.url("/emoji/apple", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikgoogle") {
      const res = api.url("/emoji/google", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stiksamsung") {
      const res = api.url("/emoji/samsung", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikmicrosoft") {
      const res = api.url("/emoji/microsoft", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikwhatsapp") {
      const res = api.url("/emoji/whatsapp", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stiktwitter") {
      const res = api.url("/emoji/twitter", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikfacebook") {
      const res = api.url("/emoji/facebook", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikskype") {
      const res = api.url("/emoji/skype", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikjoypixels") {
      const res = api.url("/emoji/joypixels", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikopenmoji") {
      const res = api.url("/emoji/openmoji", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikemojipedia") {
      const res = api.url("/emoji/emojipedia", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stiklg") {
      const res = api.url("/emoji/lg", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikjoypixels") {
      const res = api.url("/emoji/joypixels", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikhtc") {
      const res = api.url("/emoji/htc", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikmozilla") {
      const res = api.url("/emoji/mozilla", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stiksoftbank") {
      const res = api.url("/emoji/softbank", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikdocomo") {
      const res = api.url("/emoji/docomo", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    } else if (command == "stikkddi") {
      const res = api.url("/emoji/kddi", {
        emoji: text,
      });
      var stiker = await sticker5(res, {
        packname: Config.packname,
      });
      await conn.sendFile(m.chat, stiker, "emror.webp", "", m);
    }
  } catch (e) {
    console.log(e);
    throw "*🚩 Stiker tidak di temukan!*";
  }
};
export default {
  command: [
    "stikapple",
    "stikkddi",
    "stikgoogle",
    "stikdocomo",
    "stiksoftbank",
    "stikhtc",
    "stikmozilla",
    "stiklg",
    "stikopenmoji",
    "stikemojipedia",
    "stikjoypixels",
    "stikopenmoji",
    "stikfacebook",
    "stikskype",
    "stikwhatsapp",
    "stiktwitter",
    "stiksamsung",
    "stikmicrosoft",
  ],
  category: ["sticker"],
  limit: true,
  help: [
    "stikapple",
    "stikkddi",
    "stikgoogle",
    "stikdocomo",
    "stiksoftbank",
    "stikhtc",
    "stikmozilla",
    "stiklg",
    "stikopenmoji",
    "stikemojipedia",
    "stikjoypixels",
    "stikopenmoji",
    "stikfacebook",
    "stikskype",
    "stikwhatsapp",
    "stiktwitter",
    "stiksamsung",
    "stikmicrosoft",
  ],
  handler,
};
