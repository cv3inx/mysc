import __imp_moment_timezone_42 from "moment-timezone";
const handler = async function (m, { conn, usedPrefix, command }) {
  let _uptime = process.uptime() * 1000;
  let tio = clockString(_uptime);
  let time = __imp_moment_timezone_42.tz("Asia/Jakarta").format("HH:mm:ss");
  var ct = `
*───「 RUNTIME BOT 」───*

Runtime : ${tio}
    `;
  m.reply(ct);
};
export default {
  command: /^(uptime|runtime)$/i,
  category: ["info"],
  help: ["runtime"],
  handler,
};
function clockString(ms) {
  let days = Math.floor(ms / (24 * 60 * 60 * 1000));
  let daysms = ms % (24 * 60 * 60 * 1000);
  let hours = Math.floor(daysms / (60 * 60 * 1000));
  let hoursms = ms % (60 * 60 * 1000);
  let minutes = Math.floor(hoursms / (60 * 1000));
  let minutesms = ms % (60 * 1000);
  let sec = Math.floor(minutesms / 1000);
  return days + " Day " + hours + " Hour " + minutes + " Minute " + sec + " Second ";
}
