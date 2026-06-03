import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
let handler = async (m, { conn, usedPrefix: _p, __dirname, args, text, usedPrefix }) => {
  let notreply = "Balas Chatnya !";
  if (!m.quoted) throw notreply;
  let notemo = `📍 Contoh Penggunaan :\n${usedPrefix}react 🗿`;
  if (!text) throw notemo;
  conn.relayMessage(
    m.chat,
    {
      reactionMessage: {
        key: {
          id: m.quoted.id,
          remoteJid: m.chat,
          fromMe: true,
        },
        text: `${text}`,
      },
    },
    {
      messageId: m.id,
    }
  );
};
handler.help = ["react <emoji>"];
handler.category = ["tools"];
handler.command = /^(react)$/i;
export default handler;
