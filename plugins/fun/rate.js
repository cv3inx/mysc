const handler = async function (m, { args, conn }) {
  if (!args.length)
    return conn.reply(
      m.chat,
      "Masukkan sesuatu untuk dirate!\nContoh: *.rate seberapa cocok aku dan dia*",
      m
    );

  // Menghasilkan angka random antara 1 - 100
  let rating = Math.floor(Math.random() * 100) + 1;

  // Format pesan
  let text = `✨ *Pertanyaan:* ${args.join(" ")}\n📊 *Jawaban:* ${rating}%`;

  // Kirim balasan
  conn.reply(m.chat, text, m);
};
export default {
  command: /^(rate|seberapa|cocok|kece)$/i,
  category: ["fun"],
  limit: true,
  isGroup: true,
  fail: null,
  help: ["rate"],
  handler,
};
