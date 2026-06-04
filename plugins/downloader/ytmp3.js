import axios from "axios";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text)
    throw `Masukan URL!\n\ncontoh:\n${usedPrefix + command} https://youtu.be/4rDOsvzTicY?si=3Ps-SJyRGzMa83QT`;
  if (!text) throw "masukan link youtube";
  m.reply(Config.wait);
  const response = await axios.get(
    api.url("/download/ytmp3", {
      url: text,
    })
  );
  const res = response.data.result;
  var { mp3, id, title, source, duration } = res;
  let caption = `*Title:* ${title}\n*Duration:* ${duration}`;
  // await conn.sendFile(m.chat, mp3, null, m);
  await conn.sendMessage(
    m.chat,
    {
      document: {
        url: mp3,
      },
      mimetype: "audio/mpeg",
      fileName: `${title}.mp3`,
      caption: caption,
    },
    {
      quoted: m,
    }
  );
};
export default {
  command: /^(ytmp3)$/i,
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["ytmp3"],
  handler,
};
