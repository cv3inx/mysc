import fs from "fs";
import path from "path";
import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
const storeDatabaseFilePath = path.join(__dirname, "store-database.json");
const loadStoreDatabase = () => {
  if (fs.existsSync(storeDatabaseFilePath)) {
    const data = fs.readFileSync(storeDatabaseFilePath);
    return JSON.parse(data);
  }
  return {
    store: {},
    transactions: {},
    setlist: {},
  };
};
const handler = async (message, { usedPrefix }) => {
  const storeDatabase = loadStoreDatabase();
  storeDatabase.setlist = storeDatabase.setlist || {};
  const chatId = message.chat;
  const setlist = storeDatabase.setlist[chatId] || "Setlist belum diatur.";
  return message.reply(`Setlist untuk grup ini:\n\n${setlist}`);
};
handler.help = ["ceksetlist"];
handler.category = ["store"];
handler.command = /^ceksetlist$/i;
handler.owner = true;
export default handler;
