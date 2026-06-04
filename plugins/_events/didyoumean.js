import didyoumean from "didyoumean";
import similarity from "similarity";
import { commandMatches } from "../../lib/core/plugin-runner.js";
// Thanks To Kasan
export default {
  before: function (m, { match, usedPrefix }) {
    if ((usedPrefix = (match[0] || "")[0])) {
      // the actual command word the user typed (first token after the prefix)
      let noPrefix = m.text.replace(usedPrefix, "").trim();
      let command = (noPrefix.split(" ")[0] || "").toLowerCase();
      if (!command) return;

      // If ANY enabled plugin actually matches this command (RegExp/string/
      // array), it's a real command — don't suggest anything. This is the same
      // check the handler uses, so e.g. `ttt` (matched by /^(tictactoe|t{3})$/)
      // is correctly treated as valid even though "ttt" isn't a help entry.
      // Skip plugins with a customPrefix (e.g. exec `> ` uses /(?:)/i which
      // matches everything) — they don't use the normal command prefix.
      const plugins = Object.values(global.plugins).filter((v) => v && !v.disabled);
      if (plugins.some((v) => v.command && !v.customPrefix && commandMatches(v, command))) return;

      // build the suggestion pool from the bare command words in each help entry
      const alias = plugins
        .filter((v) => v.help)
        .map((v) => v.help)
        .flat(1)
        .filter((h) => typeof h === "string")
        .map((h) => h.split(" ")[0]) // strip " [args]" so we compare command-to-command
        .filter(Boolean);
      if (alias.includes(command)) return;

      const mean = didyoumean(command, alias);
      if (!mean) return;
      const som = similarity(command, mean) * 100;
      const tio = `• Halo Kak @${m.sender.split("@")[0]} Apakah Anda sedang mencari ${usedPrefix + mean} ? \n\n ◦ Nama menu: *${usedPrefix + mean}* \n ◦ Kemiripan: *${parseInt(som)}%*`;
      m.reply(tio);
    }
  },
};
