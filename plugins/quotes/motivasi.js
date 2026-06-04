import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  try {
    let res = await fetch(`https://api.betabotz.eu.org/api/random/motivasi?&apikey=${Config.lann}`);
    let json = await res.json();
    conn.reply(m.chat, `―MOTIVASI―\n\n"${json.result}"`);
  } catch (e) {
    throw `Internal server eror!`;
  }
};
export default {
  command: /^(motivasi)$/i,
  category: ["quotes"],
  help: ["motivasi"],
  handler,
};
