import chalk from "chalk";
const color = (text, color) => {
  return !color ? chalk.green(text) : chalk.keyword(color)(text);
};
const bgcolor = (text, bgcolor) => {
  return !bgcolor ? chalk.green(text) : chalk.bgKeyword(bgcolor)(text);
};
const __default_16 = {
  color,
  bgcolor,
};
export default __default_16;
export { color };
export { bgcolor };
