const handler = async function (m, { conn, isAdmin }) {
  if (m.fromMe) throw "Nggk";
  if (isAdmin) throw "Padahal udah jadi admin";
  await conn.groupParticipantsUpdate(m.chat, [m.sender], "promote");
};
export default {
  command: /^admin.$/i,
  isROwner: true,
  isBotAdmin: true,
  handler,
};
