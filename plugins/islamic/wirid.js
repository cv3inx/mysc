import fetch from "node-fetch";
const handler = async function (m, { conn, usedPrefix, command }) {
  try {
    await m.reply(Config.wait);
    let res = await fetch(
      api.url("/muslim/wirid", {
        text: "adam",
      })
    );
    let json = await res.json();
    global.anu = [
      `―-WIRID-―\n\nId: ${json.result.data[0].id}\n\nWaktu: ${json.result.data[0].times}\n\nArabic: ${json.result.data[0].arabic}`,
      `―-WIRID-―\n\nId: ${json.result.data[1].id}\n\nWaktu: ${json.result.data[1].times}\n\nArabic: ${json.result.data[1].arabic}`,
      `―-WIRID-―\n\nId: ${json.result.data[2].id}\n\nWaktu: ${json.result.data[2].times}\n\nArabic: ${json.result.data[2].arabic}`,
    ];
    conn.reply(m.chat, `${pickRandom(global.anu)}`);
  } catch (e) {
    throw `Internal server eror!`;
  }
};
export default {
  command: /^(wirid)$/i,
  category: ["islamic"],
  isGroup: true,
  help: ["wirid"],
  handler,
};
function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}

//danaputra133
