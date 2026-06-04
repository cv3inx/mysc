const handler = async function (m, { conn }) {
  let ye = `@${m.sender.split`@`[0]}`;
  let esce = `
Hai ${ye} Bot Ini Menggunakan Script :\n• https://github.com/ERLANRAHMAT/BETABOTZ-MD2 \ndan customasi dari\nhttps://github.com/DanaPutra133/AQUABOT-V4
\n jangan lupa di follow dan Bintang nya! :)
`;
  m.reply(esce);
};
export default {
  command: /^(sc|sourcecode)$/i,
  category: ["info"],
  help: ["sc", "sourcecode"],
  handler,
};
