import fetch from "node-fetch";
let handler = async (m, { conn, text }) => {
  try {
    let img = await fetch(
      `https://api.betabotz.eu.org/api/wallpaper/meme?apikey=${Config.lann}`
    ).then((result) => result.buffer());
    await conn.sendFile(m.chat, img, "file.jpg", Config.wm, m);
  } catch (e) {
    throw `Error ${Config.eror}`;
  }
};
handler.command = /^(meme)$/i;
handler.category = ["fun"];
handler.help = ["meme"];
handler.limit = true;
export default handler;
