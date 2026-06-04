const handler = async function (m, { conn, command, text, usedPrefix }) {
  if (!text) throw `🚩 *Contoh:* ${usedPrefix + command} botcahx`;
  const dates = new Date();
  const timestamp = dates.getTime();
  const date = new Date(timestamp);
  const hour = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  const formattedTime = hour + ":" + minutes + ":" + seconds;
  await conn.reply(m.chat, Config.wait, m);
  try {
    if (command == "giraffe") {
      const res = api.url("/textpro/giraffe", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "magma") {
      const res = api.url("/textpro/magma", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "hallowen") {
      const res = api.url("/textpro/hallowen-text", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "valentine") {
      const res = api.url("/textpro/valentine", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "valentine2") {
      const res = api.url("/textpro/valentine2", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "neonlight") {
      const res = api.url("/textpro/neon-light", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "neongalaxy") {
      const res = api.url("/textpro/neon-galaxy", {
        text: `?text=${text}`,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "neongreen") {
      const res = api.url("/textpro/neon-green", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "brokenglass") {
      const res = api.url("/textpro/broken-glass", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "artpapper") {
      const res = api.url("/textpro/art-papper", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "glossy") {
      const res = api.url("/textpro/glossy", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "watercolor") {
      const res = api.url("/textpro/water-color", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "multicolor") {
      const res = api.url("/textpro/multi-color", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "robot") {
      const res = api.url("/textpro/robot", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "scifi") {
      const res = api.url("/textpro/scifi", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "neondevil") {
      const res = api.url("/textpro/neon-devil", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "skytext") {
      const res = api.url("/textpro/sky-text", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "vintage") {
      const res = api.url("/textpro/vintage", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "writing") {
      const res = api.url("/textpro/writing", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "engraved") {
      const res = api.url("/textpro/engraved", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "gluetext") {
      const res = api.url("/textpro/glue-text", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "pornhub") {
      const res = api.url("/textpro/pornhub", {
        text: text,
        text2: "hub",
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "holograpic") {
      const res = api.url("/textpro/holograpic", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "deluxesilver") {
      const res = api.url("/textpro/deluxe-silver", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "fabric") {
      const res = api.url("/textpro/fabric", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "wicker") {
      const res = api.url("/textpro/wicker", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "toxic") {
      const res = api.url("/textpro/toxic-bokeh", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "strawberry") {
      const res = api.url("/textpro/stroberi", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "bread") {
      const res = api.url("/textpro/bread", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "lava") {
      const res = api.url("/textpro/larva", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "koi") {
      const res = api.url("/textpro/koi", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "blood") {
      const res = api.url("/textpro/horor-blood", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "honey") {
      const res = api.url("/textpro/honey", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "ice") {
      const res = api.url("/textpro/ice", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "rusty") {
      const res = api.url("/textpro/rusty", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "captainamerica") {
      const res = api.url("/textpro/captain", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "gradient") {
      const res = api.url("/textpro/3d-gradient", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "christmas") {
      const res = api.url("/textpro/christmas", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "dropwater") {
      const res = api.url("/textpro/drop-water", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "blackpink") {
      const res = api.url("/textpro/black-pink", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "blackpink2") {
      const res = api.url("/textpro/black-pink2", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "wolflogo") {
      const res = api.url("/textpro/logo-wolf", {
        text: formattedTime,
        text2: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "naturalleaves") {
      const res = api.url("/textpro/natural-leaves", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "harrypotter") {
      const res = api.url("/textpro/logo-wolf2", {
        text: formattedTime,
        text2: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "3dstone") {
      const res = api.url("/textpro/3dstone", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "1917") {
      const res = api.url("/textpro/1917", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "thunder2") {
      const res = api.url("/textpro/thunder2", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "space") {
      const res = `https://api.betabotz.eu.org/api/textpro/space?text=${encodeURIComponent(text)}&text2=${formattedTime}&&apikey=${Config.lann}`;
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "hallowen2") {
      const res = api.url("/textpro/hallowen", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "jokerlogo") {
      const res = api.url("/textpro/joker-logo", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "blood") {
      const res = api.url("/textpro/blood", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "grafity") {
      const res = api.url("/textpro/grafity-text", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "grafity2") {
      const res = api.url("/textpro/grafity-text2", {
        text: text,
        text2: "",
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "glitch") {
      const res = api.url("/textpro/glitch", {
        text: text,
        text2: formattedTime,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "glitch2") {
      const res = api.url("/textpro/glitch2", {
        text: text,
        text2: formattedTime,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "glitch3") {
      const res = api.url("/textpro/glitch3", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "ninjalogo") {
      const res = api.url("/textpro/ninja-logo", {
        text: text,
        text2: formattedTime,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "avengers") {
      const res = api.url("/textpro/avengers-logo", {
        text: text,
        text2: "Avengers",
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "marvelstudio") {
      const res = api.url("/textpro/marvel-logo2", {
        text: text,
        text2: "Studio",
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "marvelstudio2") {
      const res = api.url("/textpro/marvel-logo3", {
        text: text,
        text2: "Studio",
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
    if (command == "batman") {
      const res = api.url("/textpro/batman-logo", {
        text: text,
      });
      await conn.sendFile(m.chat, res, "textpro.jpeg", "", m);
    }
  } catch (err) {
    console.error(err);
    throw "🚩 Terjadi kesalahan";
  }
};
export default {
  command: [
    "giraffe",
    "magma",
    "batman",
    "marvelstudio2",
    "marvelstudio",
    "avengers",
    "ninjalogo",
    "glitch3",
    "glitch2",
    "glitch",
    "grafity",
    "grafity2",
    "blood",
    "jokerlogo",
    "hallowen2",
    "space",
    "thunder2",
    "1917",
    "3dstone",
    "harrypotter",
    "wolflogo",
    "naturalleaves",
    "blackpink",
    "blackpink2",
    "dropwater",
    "christmas",
    "gradient",
    "captainamerica",
    "rusty",
    "ice",
    "honey",
    "blood",
    "koi",
    "lava",
    "bread",
    "strawberry",
    "toxic",
    "wicker",
    "fabric",
    "pornhub",
    "holograpic",
    "deluxesilver",
    "writing",
    "engraved",
    "gluetext",
    "neondevil",
    "skytext",
    "vintage",
    "multicolor",
    "robot",
    "scifi",
    "artpapper",
    "glossy",
    "watercolor",
    "neongreen",
    "brokenglass",
    "artpapper",
    "valentine2",
    "neonlight",
    "neongalaxy",
    "magma",
    "hallowen",
    "valentine",
  ],
  category: ["maker"],
  limit: true,
  help: [
    "giraffe",
    "magma",
    "batman",
    "marvelstudio2",
    "marvelstudio",
    "avengers",
    "ninjalogo",
    "glitch3",
    "glitch2",
    "glitch",
    "grafity",
    "grafity2",
    "blood",
    "jokerlogo",
    "hallowen2",
    "space",
    "thunder2",
    "1917",
    "3dstone",
    "harrypotter",
    "wolflogo",
    "naturalleaves",
    "blackpink",
    "blackpink2",
    "dropwater",
    "christmas",
    "gradient",
    "captainamerica",
    "rusty",
    "ice",
    "honey",
    "blood",
    "koi",
    "lava",
    "bread",
    "strawberry",
    "toxic",
    "wicker",
    "fabric",
    "pornhub",
    "holograpic",
    "deluxesilver",
    "writing",
    "engraved",
    "gluetext",
    "neondevil",
    "skytext",
    "vintage",
    "multicolor",
    "robot",
    "scifi",
    "artpapper",
    "glossy",
    "watercolor",
    "neongreen",
    "brokenglass",
    "artpapper",
    "valentine2",
    "neonlight",
    "neongalaxy",
    "magma",
    "hallowen",
    "valentine",
  ],
  handler,
};
