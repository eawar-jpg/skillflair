// Checks every skill and the bundled snapshot. Run with: npm run check
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const errors = [];
const skillsDir = "skills";

for (const folder of readdirSync(skillsDir)) {
  const dir = join(skillsDir, folder);
  if (!statSync(dir).isDirectory()) continue;

  const file = join(dir, "SKILL.md");
  if (!existsSync(file)) {
    errors.push(`${dir}: missing SKILL.md`);
    continue;
  }

  const match = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    errors.push(`${file}: missing frontmatter`);
    continue;
  }

  const field = (key) => {
    const line = match[1].split("\n").find((l) => l.startsWith(`${key}:`));
    return line ? line.slice(key.length + 1).trim() : "";
  };

  const name = field("name");
  const description = field("description");
  if (name !== folder) errors.push(`${file}: name "${name}" must equal folder "${folder}"`);
  if (!description) errors.push(`${file}: missing description`);
  if (description.length > 1024) errors.push(`${file}: description is over 1024 characters`);
}

const data = readFileSync("data/patterns.json", "utf8");
const copy = readFileSync("skills/skillflair/patterns.json", "utf8");
if (data !== copy) {
  errors.push("skills/skillflair/patterns.json differs from data/patterns.json");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("All skills and the snapshot copy are valid.");
