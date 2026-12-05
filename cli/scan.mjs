import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "coverage"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

/** Scan a folder with every pattern that carries a rule. Returns a list of findings. */
export function scan(root, patterns) {
  const rules = patterns
    .filter((p) => p.rule && p.rule.kind === "regex")
    .map((p) => ({ p, re: new RegExp(p.rule.pattern, p.rule.flags ?? "") }));
  const findings = [];
  const files = statSync(root).isDirectory() ? walk(root) : [root];
  for (const file of files) {
    const ext = extname(file).slice(1).toLowerCase();
    const applicable = rules.filter((r) => r.p.rule.files.includes(ext));
    if (!applicable.length) continue;
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      for (const { p, re } of applicable) {
        if (re.test(line)) {
          findings.push({
            file: relative(process.cwd(), file),
            line: i + 1,
            id: p.id,
            name: p.name,
            status: p.status,
            instead: p.instead,
          });
        }
      }
    });
  }
  return findings;
}
