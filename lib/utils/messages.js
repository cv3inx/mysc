// Centralized "permission denied / feature gated" reply messages, plus the
// dfail() helper the handler uses to reply with the right one.

export const failMessages = {
  rowner: "Perintah ini hanya dapat digunakan oleh _*OWWNER!1!1!*_",
  owner: "Perintah ini hanya dapat digunakan oleh _*Owner Bot*_!",
  mods: "Perintah ini hanya dapat digunakan oleh _*Moderator*_ !",
  premium: "Perintah ini hanya untuk member _*Premium*_ !",
  rpg: "Fitur RPG Dimatikan Oleh Admin\n\n> ketik *.enable rpg* agar dapat akses fitur rpg",
  nsfw: "Fitur NSFW Dimatikan Oleh Admin\n\n> ketik *.enable nsfw* agar dapat akses fitur NSFW",
  group: "Perintah ini hanya dapat digunakan di grup!",
  private: "Perintah ini hanya dapat digunakan di Chat Pribadi!",
  admin: "Perintah ini hanya untuk *Admin* grup!",
  botAdmin: "Jadikan bot sebagai *Admin* untuk menggunakan perintah ini!",
  unreg:
    "Silahkan daftar untuk menggunakan fitur ini dengan cara mengetik:\n\n*#daftar nama.umur*\n\nContoh: *#daftar Mansur.16*",
  restrict: "Fitur ini di *disable*!",
};

// Reply to `m` with the message for `type`. Returns the reply promise (or
// undefined if the type is unknown). `conn` is accepted for signature parity
// with the previous global.dfail.
export const dfail = (type, m, conn) => {
  const msg = failMessages[type];
  if (msg) return m.reply(msg);
};
