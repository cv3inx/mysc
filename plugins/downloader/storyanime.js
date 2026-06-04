import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  try {
    conn.reply(m.chat, Config.wait, m);
    let res = await fetch(api.url("/download/storyanime"));
    let json = await res.json();
    conn.sendFile(m.chat, json.result.url, "anime_story.mp4", "*STORY ANIME*", m);
  } catch (e) {
    throw `*Error:* ${Config.eror}`;
  }
};
export default {
  command: /^(storyanime)$/i,
  category: ["downloader"],
  help: ["storyanime"],
  limir: true,
  handler,
};
