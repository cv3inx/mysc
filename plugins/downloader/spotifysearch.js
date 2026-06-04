import fetch from "node-fetch";
const handler = async function (m, { text, conn, usedPrefix, command }) {
  if (!text) throw `*🚩 Contoh:* ${usedPrefix + command} Lathi`;
  let teks = "";
  try {
    const api = await fetch(
      api.url("/search/spotify", {
        query: text,
      })
    );
    let json = await api.json();
    let res = json.result.data;
    for (let i in res) {
      teks += `*${parseInt(i) + 1}.* *Title:* ${res[i].title}\n`;
      teks += `*Duration:* ${res[i].duration}\n`;
      teks += `*Popularity:* ${res[i].popularity}\n`;
      teks += `*Link:* ${res[i].url}\n\n`;
    }
    await conn.relayMessage(
      m.chat,
      {
        extendedTextMessage: {
          text: teks,
          contextInfo: {
            externalAdReply: {
              title: "",
              mediaType: 1,
              previewType: 0,
              renderLargerThumbnail: true,
              thumbnailUrl: "https://www.scdn.co/i/_global/open-graph-default.png",
              sourceUrl: "",
            },
          },
          mentions: [m.sender],
        },
      },
      {}
    );
  } catch (e) {
    throw `🚩 *Gagal Memuat Data!*`;
  }
};
export default {
  command: ["spotifysearch"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isGroup: false,
  help: ["spotifysearch"],
  handler,
};
