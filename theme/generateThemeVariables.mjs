import fs from "node:fs";

const json = fs.readFileSync(new URL("../styling/defaultTheme.json", import.meta.url), "utf-8");
const theme = JSON.parse(json);

console.log("Creating JS");

fs.writeFileSync(
  new URL("../styling/defaultTheme.ts", import.meta.url),
  `/* Generated from defaultTheme.json — do not edit. */
import type {Theme} from "../theme/types";
export const defaultTheme: Theme = ${json.trim()} as const;
`
);

console.log("Creating CSS");

const kebab = (key) => key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const vars = (obj, indent) => Object.entries(obj).map(([key, value]) => `${indent}--${kebab(key)}: ${value};`).join("\n");

const { colors, ...sections } = theme;
const { light, dark, neutrals, accents } = colors;
const root = { ...(neutrals ?? light), ...accents, ...Object.assign({}, ...Object.values(sections)) };

let css = `/* Generated from defaultTheme.json — do not edit. */
:root {
${vars(root, "  ")}
}
`;

if (dark) {
  css += `
@media (prefers-color-scheme: dark) {
  :root {
${vars(dark, "    ")}
  }
}
`;
}

fs.writeFileSync(new URL("../styling/defaultTheme.css", import.meta.url), css);
console.log("Done")