import fs from "fs";
const handler = async function (m, { conn, text }) {
  m.reply("Tunggu Sebentar, Sedang mengambil file Database");
  let sesi = await fs.readFileSync("./database.json");
  return await conn.sendMessage(
    m.chat,
    {
      document: sesi,
      mimetype: "application/json",
      fileName: "database.json",
    },
    {
      quoted: m,
    }
  );
};
export default {
  command: /^(getdb)$/i,
  category: ["owner"],
  isROwner: true,
  help: ["getdb"],
  handler,
};
