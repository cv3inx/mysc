import uploadImage from "../../lib/media/uploadImage.js";
import ocrapi from "ocr-space-api-wrapper";
import { loadBaileys } from "../../lib/core/baileys.js";
let baileys;
const handler = async function (m, { conn, text }) {
  if (!baileys) baileys = await loadBaileys();
  const { MessageType } = baileys;
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (!mime) throw `balas gambar dengan perintah .ocr`;
  if (!/image\/(jpe?g|png)/.test(mime)) throw `_*jenis ${mime} tidak didukung!*_`;
  let img = await q.download();
  let url = await uploadImage(img);
  let hasil = await ocrapi.ocrSpace(url);
  await m.reply(hasil.ParsedResults[0].ParsedText);
};
export default {
  command: /^(ocr|totext)$/i,
  category: ["tools"],
  limit: true,
  help: ["ocr", "totext"],
  handler,
};
