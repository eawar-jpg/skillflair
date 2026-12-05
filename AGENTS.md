# Skillflair: notes for agents working in this repo

Skillflair is a set of agent skills plus an open feed of the design clichés AI tools overuse.

## Layout

- `skills/<name>/SKILL.md` is one skill per folder. The folder name must equal the `name` in the frontmatter.
- `skills/skillflair/patterns.json` is a bundled snapshot so the skills work offline. It must be identical to `data/patterns.json`.
- `data/patterns.json` is the open snapshot of patterns. `data/schema.json` defines its shape.
- `.claude-plugin/` holds the Claude Code plugin and marketplace manifests.
- `scripts/check-skills.mjs` checks the skills and the snapshot copy.

## Rules

- Keep every `SKILL.md` short and plain. It has to read the same in every agent.
- When you change `data/patterns.json`, copy it to `skills/skillflair/patterns.json` and run `npm run check`.
- Never state a pattern as `confirmed` without evidence. New patterns start as `candidate`.
- Never put personal email addresses in commits, files or commit trailers.
- The live feed and hosted service are not in this repo.
- End every commit message with these trailers, so all three contributors show on the latest commit:
  `Co-Authored-By: Claude <noreply@anthropic.com>` and `Co-Authored-By: yourbaconog <364910340+yourbaconog@users.noreply.github.com>`. The author is the repo owner.
