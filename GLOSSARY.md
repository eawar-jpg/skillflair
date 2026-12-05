# Glossary

- **Slop**: a design choice AI tools reach for by default, so many outputs end up looking alike.
- **Pattern**: one named slop, with a description, a way to detect it and what to do instead.
- **Format**: where a pattern shows up: `ui`, `slides`, `poster`, `document` or `image`.
- **Status**: how well a pattern is established: `candidate`, `confirmed`, `rising`, `peak` or `fading`.
- **Candidate**: spotted and sourced, not yet verified by Skillflair's own tests. Every new pattern starts here.
- **Feed**: the live list of patterns, served by the private connector.
- **Snapshot**: the open copy of the feed in `data/patterns.json`, updated on a delay.
- **Connector**: the MCP tool `get_current_slop` that returns the live feed to an agent.
- **Skill**: a `SKILL.md` folder that tells an agent how to use the feed.
