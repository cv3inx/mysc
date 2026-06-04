import chalk from "chalk";
// chalk v5 dropped .keyword()/.bgKeyword() (CSS color names). Map the few names
// used in this project to hex and feed them to .hex()/.bgHex(); unknown names
// fall back to green so logging never throws.
const NAMED_COLORS = {
  orange: "#FFA500",
  red: "#FF0000",
  green: "#008000",
  blue: "#0000FF",
  yellow: "#FFFF00",
  cyan: "#00FFFF",
  magenta: "#FF00FF",
  white: "#FFFFFF",
  black: "#000000",
  gray: "#808080",
  grey: "#808080",
  aqua: "#00FFFF",
  deepskyblue: "#00BFFF",
};
const toHex = (name) =>
  typeof name === "string" && name.startsWith("#") ? name : NAMED_COLORS[name];
const color = (text, color) => {
  const hex = toHex(color);
  return !hex ? chalk.green(text) : chalk.hex(hex)(text);
};
const bgcolor = (text, bgcolor) => {
  const hex = toHex(bgcolor);
  return !hex ? chalk.green(text) : chalk.bgHex(hex)(text);
};
const __default_16 = {
  color,
  bgcolor,
};
export default __default_16;
export { color };
export { bgcolor };
