const handler = async function (m, { conn, text, usedPrefix }) {
  if (!text) throw "Berikan URL dari YouTube!";
  try {
    var aud = `https://aemt.me/youtube?url=${text}&filter=audioonly&quality=highestaudio&contenttype=audio/mpeg`;
    await conn.sendMessage(
      m.chat,
      {
        audio: {
          url: aud,
        },
        mimetype: "audio/mpeg",
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    throw "Video/Audio Tidak Ditemukan";
  }
};
export default {
  command: ["ytaudio"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  exp: 0,
  help: ["ytaudio"],
  handler,
};
