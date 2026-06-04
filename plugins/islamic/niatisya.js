import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  try {
    let res = await fetch(`https://api.betabotz.eu.org/api/muslim/niatisya?&apikey=${Config.lann}`);
    let json = await res.json();
    global.anu = [
      `―-NIAT ISYA-―\n\n${json.result[0].name}\n\nArab: ${json.result[0].arabic}\n\nLatin: ${json.result[0].latin}\n\nTerjemahan: ${json.result[0].terjemahan}`,
    ];
    conn.reply(m.chat, `${global.anu}`);
  } catch (e) {
    throw `Internal server eror!`;
  }
};
export default {
  command: /^(niatisya)$/i,
  category: ["islamic"],
  isGroup: true,
  help: ["niatisya"],
  handler,
};
