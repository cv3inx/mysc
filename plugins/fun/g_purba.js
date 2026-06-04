function handler(m, { text }) {
  let teks = text ? text : m.quoted && m.quoted.text ? m.quoted.text : m.text;
  m.reply(teks.replace(/[aiueo]/gi, "$&ve"));
}
export default {
  command: /^(purba)$/i,
  category: ["fun"],
  help: ["purba <teks>"],
  handler,
};
