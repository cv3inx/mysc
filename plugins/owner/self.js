const handler = async function (m, { conn, command }) {
  const isPublic = command === "public";
  global.opts = global.opts || {};
  if (isPublic) {
    if (!global.opts.self) return m.reply("Bot sudah dalam mode Public.");
    global.opts.self = false;
    return m.reply("Berhasil mengubah ke mode Public!");
  } else {
    if (global.opts.self) return m.reply("Bot sudah dalam mode Self.");
    global.opts.self = true;
    return m.reply("Berhasil mengubah ke mode Self!");
  }
};
export default {
  command: /^(self|public)/i,
  category: ["owner"],
  isOwner: true,
  help: ["self", "public"],
  handler,
};
