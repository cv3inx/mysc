import fs from "fs";
export default {
  all: async function (m, { isBlocked }) {
    if (isBlocked) return;
    if (
      (m.mtype === "groupInviteMessage" ||
        m.text.startsWith("Undangan untuk bergabung") ||
        m.text.startsWith("Invitation to join") ||
        m.text.startsWith("Buka tautan ini")) &&
      !m.isBaileys &&
      !m.isGroup
    ) {
      let teks = `Invite Group
• 30 Day / Rp 10k
Jika berminat hubungi: @${Config.owner[0]} untuk order:)
`;
      this.reply(m.chat, teks, m);
      const data = Config.owner.filter(([id, isCreator]) => id && isCreator);
      this.sendContact(
        m.chat,
        data.map(([id, name]) => [id, name]),
        m
      );
    }
  },
};
