# Skill specification

- One folder per skill under `skills/`. The folder name equals the `name` in the frontmatter.
- `SKILL.md` starts with frontmatter holding `name` and `description` (at most 1024 characters).
- Keep the body short and plain, so it reads the same in every agent.
- A skill reads patterns from the connector first, then from the bundled `patterns.json`.
- Run `npm run check` before committing.
