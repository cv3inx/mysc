import axios from "axios";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) {
    throw `Contoh:\n${usedPrefix + command} boobs`;
  }
  try {
    const search = await axios.get(
      api.url("/search/xvideos", {
        query: text,
      })
    );
    const hasil = search.data.result;
    let teks = `*XVIDEOS RESULTS* \n\n🔍 *KEYWORDS*: *${text}*\n\n`;
    let no = 1;
    for (let i of hasil) {
      teks += `📑 *No* : ${no++}\n📚 *Title* : ${i.title}\n⏱️ *Duration* : ${i.duration}\n🔗 *URL* ${i.url}\n\n─────────────────\n\n`;
    }
    await conn.sendMessage(m.chat, {
      react: {
        text: `⏱️`,
        key: m.key,
      },
    });
    await conn.sendMessage(
      m.chat,
      {
        image: {
          url: hasil[0].thumb,
        },
        caption: teks,
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    throw `*Server error*`;
  }
};
export default {
  command: ["xvideossearch", "xsearch"],
  category: ["internet"],
  handler,
};
