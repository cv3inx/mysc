const handler = async function (m, { conn, command }) {
  await conn.reply(m.chat, Config.wait, m);
  try {
    if (command == "gay") {
      const res = api.url("/nsfw/gay");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ahegao") {
      const res = api.url("/nsfw/ahegao");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ass") {
      const res = api.url("/nsfw/ass");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "bdsm") {
      const res = api.url("/nsfw/bdsm");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "blowjob") {
      const res = api.url("/nsfw/blowjob");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "cuckold") {
      const res = api.url("/nsfw/cuckold");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "cum") {
      const res = api.url("/nsfw/cum");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ero") {
      const res = api.url("/nsfw/ero");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "femdom") {
      const res = api.url("/nsfw/femdom");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "foot") {
      const res = api.url("/nsfw/foot");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "gangbang") {
      const res = api.url("/nsfw/gangbang");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "glasses") {
      const res = api.url("/nsfw/glasses");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "hentai") {
      const res = api.url("/nsfw/hentai");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "gifs") {
      const res = api.url("/nsfw/gifs");
      await conn.sendFile(m.chat, res, null, "", m);
    }
    if (command == "jahy") {
      const res = api.url("/nsfw/jahy");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "manga") {
      const res = api.url("/nsfw/manga");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "masturbation") {
      const res = api.url("/nsfw/masturbation");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "neko") {
      const res = api.url("/nsfw/neko");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "neko2") {
      const res = api.url("/nsfw/neko2");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "orgy") {
      const res = api.url("/nsfw/orgy");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "panties") {
      const res = api.url("/nsfw/panties");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "pussy") {
      const res = api.url("/nsfw/pussy");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "tentacles") {
      const res = api.url("/nsfw/tentacles");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "yuri") {
      const res = api.url("/nsfw/yuri");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "thighs") {
      const res = api.url("/nsfw/thighs");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "zettai") {
      const res = api.url("/nsfw/zettai");
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
  } catch (err) {
    console.error(err);
    throw "🚩 Terjadi kesalahan";
  }
};
export default {
  command: [
    "gay",
    "ahegao",
    "ass",
    "bdsm",
    "blowjob",
    "cuckold",
    "cum",
    "ero",
    "femdom",
    "foot",
    "gangbang",
    "glasses",
    "hentai",
    "gifs",
    "jahy",
    "manga",
    "masturbation",
    "neko",
    "neko2",
    "orgy",
    "tentacles",
    "pussy",
    "panties",
    "thighs",
    "yuri",
    "zettai",
  ],
  category: ["nsfw"],
  limit: true,
  isNsfw: true,
  help: [
    "gay",
    "ahegao",
    "ass",
    "bdsm",
    "blowjob",
    "cuckold",
    "cum",
    "ero",
    "femdom",
    "foot",
    "gangbang",
    "glasses",
    "hentai",
    "gifs",
    "jahy",
    "manga",
    "masturbation",
    "neko",
    "neko2",
    "orgy",
    "tentacles",
    "pussy",
    "panties",
    "thighs",
    "yuri",
    "zettai",
  ],
  handler,
};
