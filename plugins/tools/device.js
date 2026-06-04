import { loadBaileys } from "../../lib/core/baileys.js";
let baileys;
const handler = async function (m) {
  if (!baileys) baileys = await loadBaileys();
  const { getDevice } = baileys;
  m.reply(await getDevice(m.quoted ? m.quoted.id : m.key.id));
};
export default {
  command: /^(device)$/i,
  category: ["tools"],
  help: ["device"],
  handler,
};
