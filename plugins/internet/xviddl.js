import fetch from "node-fetch";
var handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw "Masukkan Query Link!";
  try {
    let anu = await fetch(
      api.url("/download/xvideosdl", {
        url: text,
      })
    );
    let hasil = await anu.json();
    conn.sendMessage(
      m.chat,
      {
        video: {
          url: hasil.result.url,
        },
        fileName: "xnxx.mp4",
        mimetype: "video/mp4",
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    throw `*Server Error!*`;
  }
};
handler.command = handler.help = ["xvideosdown", "xdown"];
handler.category = ["internet"];
export default handler;
