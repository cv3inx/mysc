import fetch from "node-fetch";
const handler = async function (m, { conn, command }) {
  try {
    let who;
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted.sender;
    else who = m.quoted.sender ? m.quoted.sender : m.sender;
    let pp = await conn
      .profilePictureUrl(who, "image")
      .catch((_) => "https://telegra.ph/file/24fa902ead26340f3df2c.png");
    conn.sendFile(m.chat, pp, "nih bang.png", "Selesai....", m, {
      jpegThumbnail: await (await fetch(pp)).arrayBuffer().then(Buffer.from),
    });
  } catch {
    let sender = m.sender;
    let pp = await conn
      .profilePictureUrl(sender, "image")
      .catch((_) => "https://telegra.ph/file/24fa902ead26340f3df2c.png");
    conn.sendFile(m.chat, pp, "pp.png", Config.wm, m, {
      jpegThumbnail: await (await fetch(pp)).arrayBuffer().then(Buffer.from),
    });
  }
};
export default {
  command: /^(avatar|ava)$/i,
  category: ["group"],
  isGroup: true,
  help: ["ava <@tag/reply>"],
  handler,
};
