const handler = async function (m, { conn, text, isAdmin, participants }) {
  let users = participants.map((u) => u.id).filter((v) => v !== conn.user.jid);
  if (!m.quoted) throw `Reply pesan`;
  conn.sendMessage(m.chat, {
    forward: m.quoted.fakeObj,
    mentions: users,
  });
};
export default {
  command: /^(totag|tag)$/i,
  category: ["group"],
  isAdmin: true,
  isGroup: true,
  help: ["totag"],
  handler,
};
