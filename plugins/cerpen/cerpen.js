import fetch from "node-fetch";
/*
   Created By Dana
   Source From: https://github.com/DanaPutra133/Aquabot-V3/blob/main/aqua%20bot/plugins/search-cerpen.js
   Github: https://github.com/DanaPutra133/Aquabot-V3/
   Created At: 13 June 2024
   Dont Delete This Watermark and Sell This Code !!!!
*/

//mulai

const handler = async function (m, { conn, command }) {
  let anu = `----(*${command}*)----\n\n`;
  if (command === "remaja") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "remaja",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "anak") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "anak",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "misteri") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "misteri",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "budaya") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "budaya",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "romantis") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "romantis",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "galau") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "galau",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "gokil") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "gokil",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "inspiratif") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "inspiratif",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "kehidupan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "kehidupan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "sastra") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "sastra",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "cerjapan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "jepang",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "cerkorea") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "korea",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "keluarga") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "keluarga",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "persahabatan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "persahabatan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "kristen") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "kristen",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "ramadhan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "ramadhan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "liburan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "liburan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "lingkungan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "lingkungan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "mengharukan") {
    const res = await (
      await fetch(
        api.url("/story/cerpen", {
          type: "mengharukan",
        })
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  }
  m.reply(anu);
  try {
  } catch (e) {
    console.log(e);
    m.reply("Maaf, cerpen tidak di temukan");
    await conn.sendMessage(m.chat, {
      react: {
        text: "😞",
        key: m.key,
      },
    });
  }
};
export default {
  command: [
    "remaja",
    "anak",
    "budaya",
    "misteri",
    "romantis",
    "cinta",
    "gokil",
    "galau",
    "Kehidupan",
    "inspiratif",
    "sastra",
    "cerjapan",
    "cerkorea",
    "keluarga",
    "persahabatan",
    "kristen",
    "ramadhan",
    "liburan",
    "lingkungan",
    "mengharukan",
  ],
  category: ["cerpen"],
  limit: true,
  isGroup: false,
  help: [
    "remaja",
    "anak",
    "budaya",
    "misteri",
    "romantis",
    "cinta",
    "gokil",
    "galau",
    "Kehidupan",
    "inspiratif",
    "sastra",
    "cerjapan",
    "cerkorea",
    "keluarga",
    "persahabatan",
    "kristen",
    "ramadhan",
    "liburan",
    "lingkungan",
    "mengharukan",
  ],
  handler,
};
