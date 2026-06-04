import dotenv from "dotenv";
dotenv.config();

global.Config = {
  owner: ["628988293463"],
  mods: ["628988293493"],
  prems: ["62898829343"],
  botNumber: "628895412375",
  pairingCode: 'NEKOBOTZ',
  usePairing: true,

  // Info Owner
  nameowner: "DitzzyAF",
  numberowner: "628988293493",
  mail: "-",

  // Sosial Media & Link
  gc: "-",
  instagram: "https://www.instagram.com/cv3inx/",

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
  groupLapor: "-",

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
