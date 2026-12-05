import { readFileSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const v = read("package.json").version;
const plugin = read(".claude-plugin/plugin.json").version;
if (plugin !== v) {
  console.error(`Version mismatch: package.json ${v}, plugin.json ${plugin}`);
  process.exit(1);
}
console.log(`Versions in sync (${v}).`);
