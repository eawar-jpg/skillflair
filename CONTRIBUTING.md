# Contributing

Thanks for helping keep AI design fresh.

## Report a slop

The most useful contribution is a report. Open an issue with the **Report a slop** template and include a screenshot and the prompt that produced it. Our team reviews reports continuously.

## Changing the data

Patterns live in `data/patterns.json` and must match `data/schema.json`. A copy sits in `skills/skillflair/patterns.json` so the skills work offline; keep the two identical. New patterns start as `candidate`. Run `npm run check` before you open a pull request. The same check runs on every push.

## Changing a skill

Each skill is one folder under `skills/` with a `SKILL.md`. The folder name must equal the `name` in its frontmatter. Keep every skill short and plain, so it reads the same way in every agent it supports.

## Pull requests

Keep each pull request small and focused, and describe what changed and why in your own words.
