import fs from "fs";
const handler = async function (m, { conn, text }) {
  m.reply("Tunggu Sebentar, Proses Getting File creds.json");
  let sesi = await fs.readFileSync("./sessions/creds.json");
  return await conn.sendMessage(
    m.chat,
    {
      document: sesi,
      mimetype: "application/json",
      fileName: "creds.json",
    },
    {
      quoted: m,
    }
  );
};
export default {
  command: /^(getsesi)$/i,
  category: ["internet"],
  isROwner: true,
  help: ["getsesi"],
  handler,
};
