import axios from "axios";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text) throw `Masukan Text!\n\ncontoh:\n${usedPrefix + command} YHAHAH WAHYU`;
  m.reply(Config.wait);
  if (command == "texttorusia") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "ru-RU",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttoindo") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "id-ID",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttoeng") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "en-US",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttojp") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "ja-JP",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttofr") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "fr-FR",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttopny") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "fil-PH",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttomy") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "my",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttojrmn") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "de-DE",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttoitly") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "it-IT",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttokr") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "jko-KR",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttothai") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "th-TH",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  } else if (command == "texttoindia") {
    const response = await axios.get(
      api.url("/sound/texttosound", {
        text1: text,
        lang: "hi-IN",
      })
    );
    const res = response.data.result;
    var mp3 = res;
    // let caption = `*Title:* ${title}\n*Duration:* ${duration}`
    await conn.sendFile(m.chat, mp3, null, m);
  }

  // await conn.sendMessage(m.chat, {
  //     document: { url: mp3 },
  //     mimetype: 'audio/mpeg',
  //     fileName: `.mp3`,
  //     // caption: caption
  // }, { quoted: m });
};
export default {
  command: [
    "texttorusia",
    "texttoindo",
    "texttoeng",
    "texttojp",
    "texttofr",
    "texttopny",
    "texttomy",
    "texttojrmn",
    "texttoitly",
    "texttokr",
    "texttothai",
    "texttoindia",
  ],
  category: ["tools"],
  limit: true,
  isGroup: true,
  isPrivate: false,
  fail: null,
  help: [
    "texttorusia",
    "texttoindo",
    "texttoeng",
    "texttojp",
    "texttofr",
    "texttopny",
    "texttomy",
    "texttojrmn",
    "texttoitly",
    "texttokr",
    "texttothai",
    "texttoindia",
  ],
  handler,
};
