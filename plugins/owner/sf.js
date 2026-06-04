import __imp_fs_55 from "fs";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text)
    throw `uhm.. teksnya mana?\n\npenggunaan:\n${usedPrefix + command} <teks>\n\ncontoh:\n${usedPrefix + command} plugins/menu.js`;
  if (!m.quoted.text) throw `balas pesan nya!`;
  let path = `${text}`;
  await __imp_fs_55.writeFileSync(path, m.quoted.text);
  m.reply(`tersimpan di ${path}`);
};
export default {
  command: /^sf$/i,
  category: ["owner"],
  isROwner: true,
  help: ["sf"].map((v) => v + " <teks>"),
  handler,
};
