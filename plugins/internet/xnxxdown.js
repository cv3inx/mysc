import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw "Masukkan Query Link!";
  try {
    let anu = await fetch(
      api.url("/download/xnxxdl", {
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
    throw `*Server error!*`;
  }
};
export default {
  command: ["xnxxdown"],
  category: ["internet"],
  help: ["xnxxdown"],
  handler,
};
