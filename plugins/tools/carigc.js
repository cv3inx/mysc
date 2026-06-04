import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `uhm.. cari apa?\n\ncontoh:\n${usedPrefix + command} mabar`;
  try {
    await m.reply(Config.wait);
    const response = await fetch(
      api.url("/search/linkgroupwa", {
        text1: text,
      })
    );
    const data = await response.json();
    if (!data.result || data.result.length === 0) throw "Group tidak ditemukan ¯\\_(ツ)_/¯";
    const teks = data.result.map((group) => group.title + "\n" + group.link).join("\n\n");
    m.reply(teks);
  } catch (error) {
    console.error(error);
    throw Config.eror;
  }
};
export default {
  command: /^carig(ro?up|c)/i,
  category: ["tools"],
  limit: true,
  help: ["carigrup <pencarian>"],
  handler,
};
