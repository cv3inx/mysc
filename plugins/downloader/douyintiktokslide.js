import fetch from "node-fetch";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (command == "tiktokslide" || command == "ttslide") {
    // Fixed the condition for 'tiktokslide' and 'ttslide' commands
    if (!text)
      throw `Masukkan URL!\n\ncontoh: ${usedPrefix + command} https://vt.tiktok.com/ZSY8XX78X/`;
    try {
      const api = await fetch(
        api.url("/download/ttslide", {
          url: text,
        })
      );
      const res = await api.json();
      for (let i of res.result.images) {
        await sleep(3000);
        conn.sendMessage(
          m.chat,
          {
            image: {
              url: i,
            },
            caption: `*Title*: ${res.result.title}`,
          },
          {
            quoted: m,
          }
        );
        //await sleep(5000);
        //  conn.sendMessage(m.chat, { audio: { url: res.result.audio[0] }, mimetype: 'audio/mpeg' }, { quoted: m });
      }
    } catch (e) {
      console.log(e);
      throw `🚩 *Terjadi kesalahan!*`;
    }
  }
  if (command == "douyinslide" || command == "douyinfoto") {
    // Fixed the condition for 'douyinslide' and 'douyinfoto' commands
    if (!text)
      throw `Masukkan URL!\n\ncontoh: ${usedPrefix + command} https://v.douyin.com/i2bPkLLo/`;
    try {
      const api = await fetch(
        api.url("/download/douyin-slide", {
          url: text,
        })
      );
      const res = await api.json();
      for (let i of res.result.images) {
        await sleep(3000);
        conn.sendMessage(
          m.chat,
          {
            image: {
              url: i,
            },
            caption: `*Title*: ${res.result.title}`,
          },
          {
            quoted: m,
          }
        );
        // await sleep(5000);
        // conn.sendMessage(m.chat, { audio: { url: res.result.audio[0] }, mimetype: 'audio/mpeg' }, { quoted: m });
      }
    } catch (e) {
      console.log(e);
      throw `🚩 *Terjadi kesalahan!*`;
    }
  }
};
export default {
  command: ["douyinslide", "douyinfoto", "ttslide", "tiktokslide"],
  category: ["downloader"],
  limit: true,
  help: ["douyinslide", "douyinfoto", "ttslide", "tiktokslide"],
  handler,
};
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
