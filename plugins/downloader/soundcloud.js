import fetch from "node-fetch";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text)
    throw `*Usage : ${usedPrefix + command} url*\n\nExample: ${usedPrefix + command} https://soundcloud.com/issabella-marchelina/sisa-rasa-mahalini-official-audio?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing`;
  if (!(text.includes("http://") || text.includes("https://")))
    throw `url invalid, please input a valid url. Try with add http:// or https://`;
  try {
    let res = await fetch(
      api.url("/download/soundcloud", {
        url: text,
      })
    );
    let anu = await res.json();
    anu = anu.result;
    let ini_txt = `*${anu.title}*\n\n`;
    await m.reply(ini_txt);
    await conn.sendMessage(
      m.chat,
      {
        audio: {
          url: anu.url,
        },
        mimetype: "audio/mpeg",
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    console.log(e);
    m.reply(`Invalid Soundcloud URL / terjadi kesalahan.`);
  }
};
export default {
  command: /^(s(ound)?cloud)$/i,
  category: ["downloader"],
  help: ["soundcloud <url>"],
  handler,
};
