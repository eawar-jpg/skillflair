#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { scan } from "../cli/scan.mjs";
import { install } from "../cli/install.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [cmd, ...args] = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const has = (n) => args.includes(n);

const HELP = `skillflair

  skillflair install [--agent claude|generic] [--dir <path>] [--global]
      Copy the skills into your agent's skills folder.
  skillflair scan [path] [--strict] [--patterns <file>]
      Check code for patterns that have a rule. --strict exits 1 on findings.
`;

try {
  if (cmd === "install") {
    const { dest, names } = install(root, { agent: flag("--agent"), dir: flag("--dir"), global: has("--global") });
    console.log(`Installed ${names.length} skills into ${dest}`);
  } else if (cmd === "scan") {
    const target = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--patterns") ?? ".";
    const file = flag("--patterns") ?? join(root, "skills/skillflair/patterns.json");
    const findings = scan(resolve(target), JSON.parse(readFileSync(file, "utf8")).patterns);
    for (const f of findings) console.log(`${f.file}:${f.line}  ${f.name} [${f.status}]\n    instead: ${f.instead}`);
    console.log(findings.length ? `\n${findings.length} finding(s).` : "No findings.");
    if (findings.length && has("--strict")) process.exit(1);
  } else {
    console.log(HELP);
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
