import { loadBaileys } from "../../lib/core/baileys.js";
var name = Config.nameowner;
var numberowner = Config.numberowner;
var gmail = Config.mail;
let baileys;
const handler = async function (m, { conn }) {
  if (!baileys) baileys = await loadBaileys();
  const {
    default: makeWASocket,
    BufferJSON,
    WA_DEFAULT_EPHEMERAL,
    generateWAMessageFromContent,
    downloadContentFromMessage,
    downloadHistory,
    proto,
    getMessage,
    generateWAMessageContent,
    prepareWAMessageMedia,
  } = baileys;
  const vcard = `BEGIN:VCARD
VERSION:3.0
N:Sy;Bot;;;
FN: ${name}
item.ORG: Creator Bot
item1.TEL;waid=${numberowner}:${numberowner}@s.whatsapp.net
item1.X-ABLabel:Nomor Creator Bot 
item2.EMAIL;type=INTERNET:${gmail}
item2.X-ABLabel:Email Owner
item3.ADR:;;🇮🇩 Indonesia;;;;
item3.X-ABADR:ac
item4.EMAIL;type=INTERNET:support@tioprm.eu.org
item4.X-ABLabel:Email Developer 
item3.ADR:;;🇮🇩 Indonesia;;;;
item3.X-ABADR:ac 
item5.URL:${Config.instagram}
item5.X-ABLabel:Website
END:VCARD`;
  const sentMsg = await conn.sendMessage(m.chat, {
    contacts: {
      displayName: "CN",
      contacts: [
        {
          vcard,
        },
      ],
    },
  });
  await conn.reply(m.chat, "Itu Adalah nomor owner Bot", sentMsg);
};
export default {
  command: ["owner", "creator"],
  category: ["info"],
  limit: true,
  help: ["owner", "creator"],
  handler,
};
