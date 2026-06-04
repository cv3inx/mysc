import fetch from "node-fetch";
const handler = async function (m, { conn, args, usedPrefix, command }) {
  if (!args[0]) {
    throw `Masukkan URL!\n\ncontoh:\n${usedPrefix + command} https://www.threads.net/@diiemofc/post/Cujx6ryoYx6?igshid=NTc4MTIwNjQ2YQ%3D%3D`;
  }
  if (!args[0].match(/threads/gi)) {
    throw `URL Tidak Ditemukan!`;
  }
  m.reply(Config.wait);
  try {
    const api = await fetch(
      api.url("/download/threads", {
        url: args[0],
      })
    ).then((results) => results.json());
    const foto = api.result.image_urls[0] || null;
    const video = api.result.video_urls[0] || null;
    if (video) {
      try {
        conn.sendFile(m.chat, video.download_url, "threads.mp4", "*THREADS DOWNLOADER*", m);
      } catch (e) {
        throw `Media video tidak ditemukan!`;
      }
    } else if (foto) {
      try {
        conn.sendFile(m.chat, foto, "threads.jpeg", "*THREADS DOWNLOADER*", m);
      } catch (e) {
        throw `Media foto tidak ditemukan!`;
      }
    } else {
      throw `Konten tidak ditemukan!`;
    }
  } catch (e) {
    console.log(e);
    throw `✖️ *Server down*`;
  }
};
export default {
  command: ["threads", "threadsdl"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isGroup: false,
  help: ["threads", "threadsdl"],
  handler,
};
