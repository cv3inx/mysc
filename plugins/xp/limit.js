const handler = async function (m) {
  let who;
  if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.sender;
  else who = m.sender;
  fdoc = {
    key: {
      remoteJid: "status@broadcast",
      participant: "0@s.whatsapp.net",
    },
    message: {
      documentMessage: {
        title: Config.wm,
      },
    },
  };
  m.reply(`${global.db.data.users[who].limit} Limit Tersisaಥ_ಥ`);
};
export default {
  command: /^(limit)$/i,
  category: ["xp"],
  help: ["limit [@user]"],
  handler,
};
