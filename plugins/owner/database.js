import fs from "fs";
import __imp_crypto_58 from "crypto";
const handler = async function (m, { conn, text }) {
  m.reply("Tunggu Sebentar, Proses Getting File database.json");
  let db = fs.readFileSync("./database.json");
  conn.sendFile(m.chat, db, "database.json", m);
};
export default {
  command: /^(db|getdb)$/i,
  category: ["owner"],
  isPremium: false,
  isOwner: true,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["getdb", "getdatabase"].map((v) => v + " <teks>"),
  handler,
};
const more = String.fromCharCode(8206);
const readMore = more.repeat(4001);
const randomID = (length) =>
  __imp_crypto_58
    .randomBytes(Math.ceil(length * 0.5))
    .toString("hex")
    .slice(0, length);
