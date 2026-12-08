// Esporta le icone kubai (stile line) come SVG statici neri per il CV: python3 cv/build.py le legge da icons.json.
import { writeFileSync } from "node:fs";
import { lineStill } from "kubai-icons/runtime";
const names = ["mail", "globe", "user-plus", "user-round", "briefcase", "layout-grid", "graduation-cap", "pen-tool", "code", "wrench", "languages", "award"];
const out = {};
for (const name of names) {
  const { default: icon } = await import(`kubai-icons/line/icons/${name}`);
  out[name] = lineStill(icon.line, { s: 1.75, color: "#111111", size: 24, id: `cv-${name}` });
}
writeFileSync(new URL("./icons.json", import.meta.url), JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, "icone");
