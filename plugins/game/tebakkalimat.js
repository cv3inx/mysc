import fetch from "node-fetch";
let timeout = 100000;
let poin = 500;
const handler = async function (m, { conn, usedPrefix }) {
  conn.tebakkalimat = conn.tebakkalimat ? conn.tebakkalimat : {};
  let id = m.chat;
  if (id in conn.tebakkalimat) {
    conn.reply(m.chat, "Masih ada soal belum terjawab di chat ini", conn.tebakkalimat[id][0]);
    throw false;
  }
  // di sini dia ngambil data dari api
  let src = await (await fetch(api.url("/game/tebakkalimat"))).json();
  let json = src;
  // buat caption buat di tampilin di wa
  let caption = `
${json.soal}

┌─⊷ *SOAL*
▢ Timeout *${(timeout / 1000).toFixed(2)} detik*
▢ Ketik ${usedPrefix}tela untuk bantuan
▢ Bonus: ${poin} Kredit sosial
▢ *Balas/ replay soal ini untuk menjawab*
└──────────────
`.trim();
  conn.tebakkalimat[id] = [
    await conn.reply(m.chat, caption, m),
    json,
    poin,
    setTimeout(() => {
      if (conn.tebakkalimat[id])
        conn.reply(
          m.chat,
          `Waktu habis!\nJawabannya adalah *${json.jawaban}*`,
          conn.tebakkalimat[id][0]
        );
      delete conn.tebakkalimat[id];
    }, timeout),
  ];
};
export default {
  command: /^tebakkalimat/i,
  category: ["game"],
  isGroup: true,
  register: false,
  help: ["tebakkalimat"],
  handler,
};
