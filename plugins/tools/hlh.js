const handler = async function (m, { command, text }) {
  let ter = command[1].toLowerCase();
  let txt = m.quoted
    ? m.quoted.text
      ? m.quoted.text
      : text
        ? text
        : m.text
    : text
      ? text
      : m.text;
  await m.reply(txt.replace(/[aiueo]/g, ter).replace(/[AIUEO]/g, ter.toUpperCase()));
};
export default {
  command: /^h([aiueo])l\1h/i,
  category: ["tools"],
  help: [..."aiueo"].map((v) => `h${v}l${v}h <teks>`),
  handler,
};
