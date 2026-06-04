import fetch from "node-fetch";
let handler = async (m, { conn, text }) => {
  try {
    let img = await fetch(
      `https://api.betabotz.eu.org/api/wallpaper/darkjokes?apikey=${Config.lann}`
    ).then((result) => result.buffer());
    await conn.sendFile(m.chat, img, "file.jpg", Config.wm, m);
  } catch (e) {
    throw `Error ${Config.eror}`;
  }
};
handler.command = /^(darkjokes)$/i;
handler.category = ["fun"];
handler.help = ["darkjokes"];
handler.limit = true;
export default handler;
