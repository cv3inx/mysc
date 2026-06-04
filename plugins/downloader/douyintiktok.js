import axios from "axios";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  let capt, urlApi;
  if (!text) {
    throw `Masukan URL!\n\ncontoh:\n${usedPrefix + command} https://vt.tiktok.com/ZSY8XguF2/`;
  }
  if (!text.match(/tiktok|douyin/gi)) {
    throw `URL Tidak Ditemukan!`;
  }
  if (
    command === "tiktok" ||
    command === "tt" ||
    command === "ttdl" ||
    command === "ttnowm" ||
    command === "tiktokdl" ||
    command === "tiktoknowm"
  ) {
    capt = `乂 *T I K T O K*`;
    urlApi = api.url("/download/tiktok", {
      url: text,
    });
  } else if (command === "douyin" || command === "douyindl") {
    capt = `乂 *D O U Y I N*`;
    urlApi = api.url("/download/douyin", {
      url: text,
    });
  }
  try {
    m.reply(Config.wait);
    const response = await axios.get(urlApi);
    const res = response.data.result;
    var { video, title, title_audio, audio } = res;
    capt += `\n\n◦ *Title* : ${title}\n◦ *Audio Title* : ${title_audio}\n`;
    if (Array.isArray(video)) {
      for (let v of video) {
        await conn.sendFile(m.chat, v, null, capt, m);
      }
    } else {
      await conn.sendFile(m.chat, video, null, capt, m);
    }
    await conn.sendMessage(
      m.chat,
      {
        audio: {
          url: audio[0],
        },
        mimetype: "audio/mpeg",
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    console.error(e);
    throw `🚩 Terjadi kesalahan, coba lagi nanti.`;
  }
};
export default {
  command: ["tiktok", "tt", "ttdl", "ttnowm", "tiktokdl", "tiktoknowm", "douyin", "douyindl"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["tiktok", "tt", "ttdl", "ttnowm", "tiktokdl", "tiktoknowm", "douyin", "douyindl"],
  handler,
};
