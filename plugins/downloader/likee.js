import axios from "axios";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text)
    throw `Masukan URL!\n\ncontoh:\n${usedPrefix + command} https://l.likee.video/v/tmj1oh`;
  try {
    if (!text.match(/likee/gi)) throw `URL Tidak Ditemukan!`;
    m.reply(Config.wait);
    const response = await axios.get(
      api.url("/download/likee", {
        url: text,
      })
    );
    const res = response.data.result;
    var { title, withwm, nowm } = res;
    let capt = `乂 *L I K E E   V I D E O*\n\n`;
    capt += `◦ *Title* : ${title}\n`;
    capt += `\n`;
    await conn.sendFile(m.chat, nowm, null, capt, m);
  } catch (e) {
    throw Config.eror;
  }
};
export default {
  command: ["likee"],
  category: ["downloader"],
  limit: true,
  help: ["likee"],
  handler,
};
