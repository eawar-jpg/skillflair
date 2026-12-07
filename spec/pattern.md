# Pattern specification

Every pattern in `data/patterns.json` follows `data/schema.json`.

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Lowercase words joined by hyphens. Never changes once published. |
| `name` | yes | Short and plain. |
| `format` | yes | `ui`, `slides`, `poster`, `document`, `image` or `video`. |
| `status` | yes | New patterns are always `candidate`. |
| `description` | yes | What the pattern is. |
| `detect` | yes | How to recognize it in a finished work. |
| `instead` | yes | What to do in its place. |
| `tags` | no | `safety` marks patterns that can mislead, exclude or hurt people. `engineering` marks front-end build faults, such as layouts that break between breakpoints. |
| `evidence` | no | One or two sentences on why it is listed. |
| `sources` | no | Links a reader can open to check it. |
| `rule` | no | A machine check, used by `skillflair scan`. |

## Rules

A rule has `kind` (only `regex` for now), `files` (file extensions), `pattern` and optional `flags`. A rule is checked line by line, so it must match on a single line. Prefer a rule that rarely misfires over one that catches everything.

## Promoting a status

A pattern moves from `candidate` to `confirmed` once the Skillflair team has verified it. Write that evidence in the pull request.
