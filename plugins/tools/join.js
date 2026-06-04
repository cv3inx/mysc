let linkRegex = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/i;
const handler = async function (m, { conn, text }) {
  let [_, code] = text.match(linkRegex) || [];
  if (!code) throw "Link invalid";
  let res = await conn.groupAcceptInvite(code);
  m.reply(`Berhasil join grup ${res.gid}`);
};
export default {
  command: /^join$/i,
  category: ["tools"],
  isPremium: true,
  help: ["join <chat.whatsapp.com>"],
  handler,
};
