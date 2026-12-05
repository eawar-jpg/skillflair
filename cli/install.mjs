import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const TARGETS = { claude: ".claude/skills", generic: ".agents/skills" };

/** Copy every bundled skill into an agent's skills folder. Returns the destination. */
export function install(packageRoot, { agent = "claude", dir, global = false } = {}) {
  const sub = TARGETS[agent];
  if (!dir && !sub) throw new Error(`Unknown agent "${agent}". Use claude, generic or --dir.`);
  const dest = dir ?? join(global ? homedir() : process.cwd(), sub);
  mkdirSync(dest, { recursive: true });
  const src = join(packageRoot, "skills");
  const names = readdirSync(src).filter((n) => existsSync(join(src, n, "SKILL.md")));
  for (const n of names) cpSync(join(src, n), join(dest, n), { recursive: true });
  return { dest, names };
}
