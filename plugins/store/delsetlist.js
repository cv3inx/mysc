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
const saveStoreDatabase = (data) => {
  fs.writeFileSync(storeDatabaseFilePath, JSON.stringify(data, null, 2));
};
const handler = async (message, { isOwner, usedPrefix }) => {
  const storeDatabase = loadStoreDatabase();
  storeDatabase.setlist = storeDatabase.setlist || {};
  const chatId = message.chat;
  if (!isOwner) throw `Hanya owner yang dapat menghapus setlist.`;
  if (storeDatabase.setlist[chatId]) {
    delete storeDatabase.setlist[chatId];
    saveStoreDatabase(storeDatabase);
    return message.reply(`Berhasil menghapus setlist untuk grup ini!`);
  } else {
    return message.reply(`Setlist untuk grup ini belum diatur.`);
  }
};
handler.help = ["delsetlist"];
handler.category = ["store"];
handler.command = /^delsetlist$/i;
handler.owner = true;
export default handler;
