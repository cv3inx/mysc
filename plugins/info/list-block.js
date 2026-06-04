import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  var block = await conn.fetchBlocklist();
  conn.reply(
    m.chat,
    "List Block:\n\n" +
      `Total: ${block == undefined ? "*0* Diblokir" : "*" + block.length + "* Diblokir"}\n` +
      block.map((v) => "乂 @" + v.replace(/@.+/, "")).join`\n`,
    m,
    {
      mentions: block,
    }
  );
};
export default {
  command: /^listbloc?k|bloc?klist|daftarbloc?k|blocks$/i,
  category: ["info"],
  isOwner: false,
  help: ["blocklist"],
  handler,
};
