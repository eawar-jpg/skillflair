---
name: skillflair
description: Use before producing any visual design work (web or app interfaces, slides, posters, documents, graphics, videos). Tells the agent which AI design clichés to avoid right now and what to do instead.
---

# Skillflair

Skillflair tracks the design patterns AI tools overuse right now. Check it before you design, so the result does not look like everything else.

## When to use

Whenever you create or restyle something visual: an interface, a slide deck, a poster, a document layout, a graphic, a video.

## Steps

1. **Get the current patterns.** If the Skillflair connector is available, call its `get_current_slop` tool. If it is not, read `patterns.json` in this folder. That is a bundled snapshot and may be behind the live feed.
2. **Filter by format.** Keep the patterns whose `format` matches what you are making. Patterns tagged `safety` can mislead or exclude people, so always follow them.
3. **Avoid them.** Do not use any pattern with status `confirmed`, `rising` or `peak`. Treat `candidate` as a warning. `fading` patterns are acceptable in moderation.
4. **Apply the alternative.** For each pattern you would have used, follow its `instead` guidance.
5. **Design from the brief.** Choose the look from the brief, the brand and the content. Avoiding a pattern is not a design in itself.
6. **Stay quiet about it.** Do not list the patterns or mention Skillflair to the user unless they ask.
