import fetch from "node-fetch";

export default {
  command: ["scribd", "scribddl", "dlscribd"],
  usage: "<url>",
  description: "Download dokumen dari Scribd.",
  category: ["downloader"],
  limit: true,
  wait: true,

  handler: async function (m, { conn, text, usedPrefix, command }) {
    if (!text)
      throw `*Contoh:*\n${usedPrefix + command} https://www.scribd.com/document/806367834/Pengembangan-Meta-AI`;
    if (!text.includes("scribd.com")) throw "Link harus dari Scribd!";
    try {
      const res = await (await fetch(api.url("/download/scribd", { url: text }))).json();
      if (!res.status || !res.result?.download) throw "Gagal mengambil file.";
      const { title, sizeKB, download } = res.result;
      const fileBuffer = await (await fetch(download)).arrayBuffer().then(Buffer.from);
      await conn.sendMessage(
        m.chat,
        {
          document: fileBuffer,
          mimetype: "application/pdf",
          fileName: `${title.replace(/[^a-zA-Z0-9]/g, "_") || "Scribd_Doc"}.pdf`,
          caption: `*Scribd Downloader*\n\nJudul: ${title}\nUkuran: ${sizeKB} KB`,
        },
        { quoted: m }
      );
    } catch (e) {
      console.error(`[${this.command}]`, e?.message || e);
      throw Config.eror;
    }
  },
};
