import { loadBaileys } from "../../lib/core/baileys.js";
let baileys;
let handler = async (m) => {
  if (!baileys) baileys = await loadBaileys();
  const { getDevice } = baileys;
  m.reply(await getDevice(m.quoted ? m.quoted.id : m.key.id));
};
handler.help = ["device"];
handler.category = ["tools"];
handler.command = /^(device)$/i;
export default handler;
