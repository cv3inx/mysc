import search from "yt-search";
import axios from "axios";
const handler = async function (m, { conn, text, usedPrefix }) {
  if (!text) throw "Enter Title / Link From YouTube!";
  try {
    m.reply("tunggu ya kak\n> musik sedang di cari...");
    const look = await search(text);
    const convert = look.videos[0];
    if (!convert) throw "Video/Audio Tidak Ditemukan";
    if (convert.seconds >= 3600) {
      return conn.reply(m.chat, "Video is longer than 1 hour!", m);
    } else {
      let videoUrl;
      try {
        videoUrl = await youtube(convert.url);
      } catch (e) {
        conn.reply(m.chat, "Please wait...", m);
        videoUrl = await youtube(convert.url);
      }
      let caption = "";
      caption += `∘ Title : ${convert.title}\n`;
      caption += `∘ Ext : Search\n`;
      caption += `∘ ID : ${convert.videoId}\n`;
      caption += `∘ Duration : ${convert.timestamp}\n`;
      caption += `∘ Viewers : ${convert.views}\n`;
      caption += `∘ Upload At : ${convert.ago}\n`;
      caption += `∘ Author : ${convert.author.name}\n`;
      caption += `∘ Channel : ${convert.author.url}\n`;
      caption += `∘ Url : ${convert.url}\n`;
      caption += `∘ Description : ${convert.description}\n`;
      caption += `∘ Thumbnail : ${convert.image}`;
      await conn.relayMessage(
        m.chat,
        {
          extendedTextMessage: {
            text: caption,
            mentions: [m.sender],
          },
        },
        {}
      );
      await conn.sendMessage(
        m.chat,
        {
          video: {
            url: videoUrl.result.mp4,
          },
          mimetype: "video/mp4",
        },
        {
          quoted: m,
        }
      );
    }
  } catch (e) {
    conn.reply(m.chat, `*Error:* ` + e, m);
  }
};
export default {
  command: ["playvid"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  help: ["playvid"],
  handler,
};
async function youtube(url) {
  try {
    const { data } = await axios.get(
      "https://api.betabotz.eu.org/api/download/ytmp4?url=" + url + "&apikey=" + Config.lann
    );
    return data;
  } catch (e) {
    return e;
  }
}

