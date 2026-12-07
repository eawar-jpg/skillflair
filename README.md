<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/lockup-dark.png">
  <img src="assets/lockup.png" alt="Skillflair" height="64">
</picture>

**Your AI agent, minus today's slop.**

A live feed of the slop AI keeps producing: design clichés, unsafe habits and front-end build faults, in interfaces, slide decks, posters, documents, graphics and videos, with fresh alternatives to use instead.

[![npm](https://img.shields.io/npm/v/skillflair?style=flat-square)](https://www.npmjs.com/package/skillflair)
![Code license](https://img.shields.io/badge/code-MIT-blue?style=flat-square)
![Data license](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey?style=flat-square)

[The problem](#the-problem) · [What it covers](#what-it-covers) · [How it works](#how-it-works) · [Install](#install) · [Contributing](#contributing)

</div>

---

## The problem

Ask an AI to design anything and you get the same result back: the same gradients, the same glowing edges, the same layout, the same slide. New slop shows up every day, and by the time a style guide lists one, the next has taken its place.

Static rule lists cannot keep up. A ban list that never changes becomes the next thing everyone copies.

## What Skillflair does

- **Keeps watch** on the patterns AI tools overuse, as new ones emerge.
- **Names** each one, with a rule your agent can use to detect it.
- **Replaces** it with fresh directions, so your agent has something better to reach for.
- **Stays current.** Your agent reads a live feed, not a file that went stale last month.

## What it covers

Slop is not limited to web interfaces. Skillflair tracks it wherever AI makes visual work.

| Format | Examples of what it catches |
| --- | --- |
| Web and app interfaces | Glow effects, default gradients, templated layouts |
| Presentations and decks | Stock structures, repeated slide compositions |
| Posters and print | Familiar layouts and color treatments |
| Documents and PDFs | Boilerplate formatting and styling habits |
| Images and graphics | Recurring visual tropes |
| Videos | Melting shapes, stiff motion, stock music and captions |

## How it works

1. **Detect.** Standard prompts run across the major AI agents. A detector scans the outputs and measures which patterns keep repeating.
2. **Review.** Our team checks every candidate before it is published, so the feed stays small and trustworthy.
3. **Deliver.** Your agent pulls the current list through the Skillflair skill or the MCP connector, and designs around it.

Each pattern carries a status that shows where it is in its life.

| Status | Meaning |
| --- | --- |
| Candidate | Spotted, not yet confirmed |
| Confirmed | Verified by the Skillflair team |
| Rising | Appearing more often each week |
| Peak | Everywhere right now, so avoid it |
| Fading | Past its peak, acceptable in moderation |

## What a pattern looks like

One entry from the snapshot, which holds 100 patterns. The shape is defined in `data/schema.json`.

```json
{
  "id": "neon-line-behind-border",
  "name": "Neon glow and shadow behind borders",
  "format": "ui",
  "status": "confirmed",
  "description": "A glowing neon line, colored shadow or halo sits behind or around the border of a card or container.",
  "detect": "A blurred or gradient line behind a bordered element, a bright colored glow hugging its edge, or a colored box-shadow with no offset and a wide blur.",
  "instead": "Use a plain hairline border and let spacing, type and contrast carry the emphasis.",
  "evidence": "Identified by the Skillflair team."
}
```

## Find the fix by problem

| What you are seeing | Use |
| --- | --- |
| Every page the agent builds has the same purple gradient and three icon cards | `skillflair`, which checks the feed before it builds |
| You already have a design and want to know what looks generic | `skillflair-audit` |
| You have a brief and want fresh options, not the default one | `skillflair-directions` |
| You want a quick check on code before it ships | `skillflair scan` |

## What's inside

| Part | What it does |
| --- | --- |
| `skills/skillflair` | Checks the current feed before your agent designs anything |
| `skills/skillflair-audit` | Reviews existing work against the feed and lists what to fix |
| `skills/skillflair-directions` | Proposes three fresh directions for a brief |
| `bin/skillflair.mjs` | `install` copies the skills into your agent, `scan` checks code against the patterns that have a rule |
| `spec/` and `template/` | How to write a pattern or a skill, with starting files |

## Install

### 1. Connect the live list

This works today in Claude, Claude Code, ChatGPT, Cursor, Windsurf, Lovable, Bolt, Replit, Devin and Emergent. The connector gives your agent the current list of patterns, with how to spot each one and what to do instead. No sign-in is needed.

```
https://skillflair.easwars.com/api/mcp
```

- **Claude app:** Settings, then Connectors, then Add custom connector. Paste the address and name it Skillflair.
- **Claude Code:**

  ```
  claude mcp add --transport http skillflair https://skillflair.easwars.com/api/mcp
  ```

- **Cursor:** add this to `mcp.json`.

  ```json
  {"mcpServers":{"skillflair":{"url":"https://skillflair.easwars.com/api/mcp"}}}
  ```

- **ChatGPT:** Settings, then Apps, then Advanced settings, and turn on Developer mode. Choose Create app, set the connection to Server URL, paste the address and set authentication to none. May need a paid plan.
- **Windsurf:** open the MCP config file from the Cascade MCP menu and add this.

  ```json
  {"mcpServers":{"skillflair":{"serverUrl":"https://skillflair.easwars.com/api/mcp"}}}
  ```

- **Lovable:** Connectors, then Add custom, then MCP server. Paste the address.
- **Bolt:** open the MCP connectors in settings, add a custom MCP server and paste the address in the URL field.
- **Replit:** Settings, then Integrations, then Add custom, then Add personal MCP server. Name it Skillflair, paste the address and choose Test and save.
- **Devin:** Settings, then Connections, then MCP servers, then Add a custom MCP. Choose the HTTP transport and paste the address. Needs permission to manage MCP servers.
- **Emergent:** Advanced controls, then Select MCP tools, then New MCP server. Name it Skillflair and add the address. May need a paid plan.
- **Any other agent:** add a remote MCP server with the address above. The tool is `get_current_slop`, with an optional `format` and `status`.

### 2. Add the skills

One command does it:

```
npx skillflair install
```

It copies the skills into your agent's skills folder. Use `--agent generic` or `--dir <path>` for other agents. Without the connector, the skills use the snapshot that ships with them.

### 3. Scan your code

```
npx skillflair scan ./src
```

Checks a folder for the patterns that have a machine rule. Add `--strict` to exit with an error when something is found.

## Open by design

The skill, the schema, the detection rules and a snapshot of the patterns are open. The live feed and the hosted service run separately, which keeps what you install small.

- Code: [MIT](./LICENSE)
- Pattern data: CC BY 4.0, so you can reuse it with credit.

## Contributing

Spotted a new slop? Open an issue with a screenshot and the prompt that produced it. Reports are reviewed continuously.

## Support

Questions or feedback: eas@easwars.com

## Contributors

Built by [eawar-jpg](https://github.com/eawar-jpg) and [yourbaconog](https://github.com/yourbaconog), with Claude.

## Built with

JavaScript (Node.js). Pattern data is JSON and the skills are Markdown.

## License

MIT. See [LICENSE](./LICENSE).
