import fetch from "node-fetch";
let handler = async (m, { conn, text }) => {
  try {
    let img = await fetch(api.url("/wallpaper/darkjokes")).then((result) => result.buffer());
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
