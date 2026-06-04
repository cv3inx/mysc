import fetch from "node-fetch";
/*
   Created By Dana
   Source From: https://github.com/DanaPutra133/Aquabot-V3/blob/main/aqua%20bot/plugins/search-cerpen.js
   Github: https://github.com/DanaPutra133/Aquabot-V3/
   Created At: 13 June 2024
   Dont Delete This Watermark and Sell This Code !!!!
*/

//mulai

let handler = async (m, { conn, command }) => {
  let anu = `----(*${command}*)----\n\n`;
  if (command === "remaja") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=remaja&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "anak") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=anak&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "misteri") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=misteri&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "budaya") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=budaya&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "romantis") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=romantis&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "galau") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=galau&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "gokil") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=gokil&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "inspiratif") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=inspiratif&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "kehidupan") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=kehidupan&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "sastra") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=sastra&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "cerjapan") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=jepang&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "cerkorea") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=korea&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "keluarga") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=keluarga&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "persahabatan") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=persahabatan&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "kristen") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=kristen&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "ramadhan") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=ramadhan&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "liburan") {
    const res = await (
      await fetch(`https://api.betabotz.eu.org/api/story/cerpen?type=liburan&apikey=${Config.lann}`)
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "lingkungan") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=lingkungan&apikey=${Config.lann}`
      )
    ).json();
    anu += `Judul: *${res.result.title}*\nAuthor: *${res.result.author}*\nKategori: *${res.result.kategori}*\nLolos: *${res.result.lolos}*\n\n*Cerita:* ${res.result.cerita}\n `;
  } else if (command === "mengharukan") {
    const res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/story/cerpen?type=mengharukan&apikey=${Config.lann}`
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
handler.help = handler.command = [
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
];
handler.category = ["cerpen"];
handler.group = false;
handler.limit = true;
export default handler;
