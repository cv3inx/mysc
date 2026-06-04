import dotenv from "dotenv";
dotenv.config();

global.Config = {
  owner: ["6281289694906"],
  mods: ["6281289694906"],
  prems: ["6281289694906"],
  botNumber: "6281289694906",

  // Info Owner
  nameowner: "LANN",
  numberowner: "6281289694906",
  mail: "danaputra10012@gmail.com",

  // Sosial Media & Link
  gc: "https://chat.whatsapp.com/I5RpePh2b5u37OyFjzCNTr",
  instagram: "https://www.instagram.com/dana_putra13/",

  // Pesan Bot
  wm: "// @cv3inx",
  wait: "*Please Wait...*",
  eror: "_*An unknown error on server side*_",
  stiker_wait: "*⫹⫺ Stiker sedang dibuat...*",

  // Media
  qris: "https://cdn.filn.pp.ua/uploads/betabotzapi/41616.jpg",
  thumb: "https://telegra.ph/file/3a34bfa58714bdef500d9.jpg",

  // Sticker
  packname: "Sticker by",
  author: "Nekobot",

  // Pengaturan
  maxwarn: "3",
  groupLapor: "120363216901617825@g.us",

  // Fitur Toggle
  autobio: false,
  antiporn: false,
  spam: false,
  gcspam: false,

  // Prefix
  prefix: "./#",

  // API Keys
  lann: process.env.API_KEY_BETABOTZ || "",
  aksesKey: process.env.API_KEY_BETABOTZ_AKSESKEY || "",

  // Tidak boleh diubah
  APIs: {
    lann: "https://api.betabotz.eu.org",
  },

  get APIKeys() {
    return {
      "https://api.betabotz.eu.org": this.lann,
    };
  },
};
