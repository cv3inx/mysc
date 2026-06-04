import { loadBaileys } from "../../lib/core/baileys.js";
let baileys;
const handler = async function (m, { conn, text, usedPrefix }) {
  if (!baileys) baileys = await loadBaileys();
  const { MessageType } = baileys;
  function no(number) {
    return number.replace(/\s/g, "").replace(/([@+-])/g, "");
  }
  if (!text) {
    return conn.reply(
      m.chat,
      `*『 G A G A L 』*\n\n${usedPrefix}unprem @tag/nomor|days\n\n*Example:* ${usedPrefix}unprem 6285764068784|99`,
      m
    );
  }
  text = no(text) + "@s.whatsapp.net";
  global.db.data.users[text].premium = false;
  global.db.data.users[text].premiumTime = 0;
  conn.reply(m.chat, `*Berhasil menghapus akses premium untuk @${text.split("@")[0]}.*`, m, {
    contextInfo: {
      mentionedJid: [text],
    },
  });
};
export default {
  command: /^(unprem|delprem)$/i,
  category: ["owner"],
  isOwner: true,
  fail: null,
  help: ["unprem"],
  handler,
};
