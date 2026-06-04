import fetch from "node-fetch";
const handler = async function (m, { conn, text }) {
  try {
    let img = await fetch(api.url("/wallpaper/darkjokes")).then((result) =>
      result.arrayBuffer().then(Buffer.from)
    );
    await conn.sendFile(m.chat, img, "file.jpg", Config.wm, m);
  } catch (e) {
    throw `Error ${Config.eror}`;
  }
};
export default {
  command: /^(darkjokes)$/i,
  category: ["fun"],
  limit: true,
  help: ["darkjokes"],
  handler,
};
