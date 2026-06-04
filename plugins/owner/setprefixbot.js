const handler = async function (m, { conn, text }) {
  if (!text) throw `No Prefix detected...`;
  Config.prefix = new RegExp(
    "^[" +
      (text || global.opts["prefix"] || "‎xzXZ/i!#$%+£¢€¥^°=¶∆×÷π√✓©®:;?&.\\-").replace(
        /[|\\{}()[\]^$+*?.\-\^]/g,
        "\\$&"
      ) +
      "]"
  );
  await m.reply(`Prefix telah ditukar ke *${text}*`);
  // conn.fakeReply(m.chat, 'Prefix telah ditukar ke *${text}*', '0@s.whatsapp.net', 'Set Prefix Bot')
};
export default {
  command: /^(setprefix)$/i,
  category: ["owner"],
  isROwner: true,
  help: ["setprefix"].map((v) => v + " [prefix]"),
  handler,
};
