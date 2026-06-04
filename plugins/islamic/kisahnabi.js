import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  try {
    let res = await fetch(
      `https://api.betabotz.eu.org/api/muslim/kisahnabi2?&apikey=${Config.lann}`
    );
    let json = await res.json();
    global.anu = [
      `―-KISAH NABI 2-―\n\n${json.result[0].name}\n\nTahun kelahiran: ${json.result[0].thn_kelahiran}\n\nUsia: ${json.result[0].usia}\n\n\nStory: ${json.result[0].description}`,
    ];
    conn.reply(m.chat, `${global.anu}`);
  } catch (e) {
    throw `Internal server eror!`;
  }
};
export default {
  command: /^(kisahnabi2)$/i,
  category: ["islamic"],
  isGroup: true,
  help: ["kisahnabi2"],
  handler,
};
