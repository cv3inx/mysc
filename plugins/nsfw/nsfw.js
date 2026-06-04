let handler = async (m, { conn, command }) => {
  await conn.reply(m.chat, Config.wait, m);
  try {
    if (command == "gay") {
      const res = `https://api.betabotz.eu.org/api/nsfw/gay?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ahegao") {
      const res = `https://api.betabotz.eu.org/api/nsfw/ahegao?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ass") {
      const res = `https://api.betabotz.eu.org/api/nsfw/ass?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "bdsm") {
      const res = `https://api.betabotz.eu.org/api/nsfw/bdsm?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "blowjob") {
      const res = `https://api.betabotz.eu.org/api/nsfw/blowjob?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "cuckold") {
      const res = `https://api.betabotz.eu.org/api/nsfw/cuckold?apikey=ct${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "cum") {
      const res = `https://api.betabotz.eu.org/api/nsfw/cum?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "ero") {
      const res = `https://api.betabotz.eu.org/api/nsfw/ero?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "femdom") {
      const res = `https://api.betabotz.eu.org/api/nsfw/femdom?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "foot") {
      const res = `https://api.betabotz.eu.org/api/nsfw/foot?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "gangbang") {
      const res = `https://api.betabotz.eu.org/api/nsfw/gangbang?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "glasses") {
      const res = `https://api.betabotz.eu.org/api/nsfw/glasses?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "hentai") {
      const res = `https://api.betabotz.eu.org/api/nsfw/hentai?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "gifs") {
      const res = `https://api.betabotz.eu.org/api/nsfw/gifs?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, null, "", m);
    }
    if (command == "jahy") {
      const res = `https://api.betabotz.eu.org/api/nsfw/jahy?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "manga") {
      const res = `https://api.betabotz.eu.org/api/nsfw/manga?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "masturbation") {
      const res = `https://api.betabotz.eu.org/api/nsfw/masturbation?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "neko") {
      const res = `https://api.betabotz.eu.org/api/nsfw/neko?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "neko2") {
      const res = `https://api.betabotz.eu.org/api/nsfw/neko2?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "orgy") {
      const res = `https://api.betabotz.eu.org/api/nsfw/orgy?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "panties") {
      const res = `https://api.betabotz.eu.org/api/nsfw/panties?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "pussy") {
      const res = `https://api.betabotz.eu.org/api/nsfw/pussy?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "tentacles") {
      const res = `https://api.betabotz.eu.org/api/nsfw/tentacles?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "yuri") {
      const res = `https://api.betabotz.eu.org/api/nsfw/yuri?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "thighs") {
      const res = `https://api.betabotz.eu.org/api/nsfw/thighs?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
    if (command == "zettai") {
      const res = `https://api.betabotz.eu.org/api/nsfw/zettai?apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "nsfw.jpg", "", m);
    }
  } catch (err) {
    console.error(err);
    throw "🚩 Terjadi kesalahan";
  }
};
handler.command = handler.help = [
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
];
handler.category = ["nsfw"];
handler.limit = true;
handler.nsfw = true;
export default handler;
