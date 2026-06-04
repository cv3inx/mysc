import fetch from "node-fetch";
const handler = async function (m, { conn, args, usedPrefix, command }) {
  if (!args[0])
    throw `Masukkan URL!\n\nContoh:\n${usedPrefix + command} https://open.spotify.com/track/3zakx7RAwdkUQlOoQ7SJRt`;
  if (!args[0].match(/spotify/gi)) throw `URL Tidak Ditemukan!`;
  m.reply("Tunggu sebentar...");
  const urll = args[0];
  try {
    const res = await fetch(
      api.url("/download/spotify", {
        url: args[0],
      })
    );
    let jsons = await res.json();
    const { thumbnail, title, name, duration, url } = jsons.result.data;
    const { id, type } = jsons.result.data.artist;
    let captionvid = `∘ Title: ${title}\n∘ Id: ${id}\n∘ Duration: ${duration}\n∘ Type: ${type}`;
    await m.reply(captionvid);
    await conn.sendMessage(
      m.chat,
      {
        audio: {
          url: url,
        },
        mimetype: "audio/mpeg",
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    throw `*Server down!*`;
  }
};
export default {
  command: /^(spotify)$/i,
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["spotify"],
  handler,
};
