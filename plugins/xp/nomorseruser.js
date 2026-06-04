import { createHash } from "crypto";
const handler = async function (m, { text, usedPrefix }) {
  let sn = createHash("md5").update(m.sender).digest("hex");
  m.reply(
    `
Serial Number kamu: 
${sn}`.trim()
  );
};
export default {
  command: ["nomorseri"],
  category: ["xp", "rpg"],
  isGroup: true,
  rpg: true,
  help: ["nomorseri"],
  handler,
};
