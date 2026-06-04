const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text)
    return m.reply(
      `Menggunakan perintah\n\n*${usedPrefix + command}* Halo apa? @${m.sender.split`@`[0]} tidak ada dan Anda`,
      null,
      {
        mentions: [m.sender],
      }
    );
  let cm = copy(m);
  let who;
  if (text.includes("@0")) who = "0@s.whatsapp.net";
  else if (m.isGroup) who = cm.participant = m.mentionedJid[0];
  else who = m.chat;
  if (!who)
    return m.reply(
      `Menggunakan perintah\n\n*${usedPrefix + command}* Halo apa? @${m.sender.split`@`[0]} tidak ada dan Anda`,
      null,
      {
        mentions: [m.sender],
      }
    );
  cm.key.fromMe = false;
  cm.message[m.mtype] = copy(m.msg);
  let sp = "@" + who.split`@`[0];
  let [fake, ...real] = text.split(sp);
  conn.fakeReply(
    m.chat,
    real.join(sp).trimStart(),
    who,
    fake.trimEnd(),
    m.isGroup ? m.chat : false,
    {
      contextInfo: {
        mentionedJid: conn.parseMention(real.join(sp).trim()),
      },
    }
  );
};
export default {
  command: /^(fitnah|fakereply|fake)$/,
  category: ["tools"],
  help: ["fake <text> @user <text2>"],
  handler,
};
function copy(obj) {
  return JSON.parse(JSON.stringify(obj));
}
