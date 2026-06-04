import fetch from "node-fetch";
let handler = async (m, { conn }) => {
  try {
    conn.reply(m.chat, Config.wait, m);
    let res = await fetch(
      `https://api.betabotz.eu.org/api/download/storyanime?apikey=${Config.lann}`
    );
    let json = await res.json();
    conn.sendFile(m.chat, json.result.url, "anime_story.mp4", "*STORY ANIME*", m);
  } catch (e) {
    throw `*Error:* ${Config.eror}`;
  }
};
handler.help = ["storyanime"];
handler.category = ["downloader"];
handler.command = /^(storyanime)$/i;
handler.limir = true;
export default handler;
