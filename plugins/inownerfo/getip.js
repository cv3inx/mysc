import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let ip = await fetch(`https://api.betabotz.eu.org/ip`).then((response) => response.text());
  let message = `your ip: ${ip}`;
  m.reply(message);
};
export default {
  command: /^(getip)$/i,
  category: ["inownerfo"],
  help: ["getip"],
  handler,
};
