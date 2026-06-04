import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `*Example:* ${usedPrefix + command} 172720204487`;
  m.reply(Config.wait);
  try {
    let res = await (
      await fetch(
        api.url("/tools/cekbillpln", {
          id: text,
        })
      )
    ).json();
    let content = `*T A G I H A N  P L N*\n\n`;
    if (res.status && res.result) {
      content += `  ◦ *ID Pelanggan:* ${res.result.id_pelanggan}\n`;
      content += `  ◦ *Nama:* ${res.result.nama_pelanggan}\n`;
      content += `  ◦ *Jumlah Tagihan:* ${res.result.jumlah_tagihan}\n`;
      content += `  ◦ *Periode:* ${res.result.periode}\n`;
      content += `  ◦ *Stand Meter:* ${res.result.stand_meter}\n`;
      content += `  ◦ *Tarif/Daya:* ${res.result.tarif_daya}\n`;
      content += `  ◦ *Total Bulan:* ${res.result.total_bulan}\n`;
    } else {
      content += "Data tagihan tidak ditemukan.";
    }
    await m.reply(content);
  } catch (error) {
    throw error;
  }
};
export default {
  command: ["cekbillpln", "tagihanpln", "pln"],
  category: ["tools"],
  limit: true,
  help: ["cekbillpln", "tagihanpln", "pln"],
  handler,
};
