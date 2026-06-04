const handler = async function (m) {
  let krtu = `web`;
  m.reply(
    `
> https://api.betabotz.eu.org
> https://tools.betabotz.eu.org

`.trim()
  );
};
export default {
  command: /^(web)$/i,
  handler,
};
