---
name: skillflair-audit
description: Use to review existing visual work (an interface, a slide deck, a poster, a document, a graphic or a video) against the design clichés AI tools overuse right now, and list what to fix. Use when asked to review, critique or check a design for AI slop.
---

# Skillflair audit

Review finished or in-progress work for the design clichés AI tools overuse right now.

## Steps

1. **Get the current patterns** exactly as the `skillflair` skill describes: the connector first, the bundled snapshot otherwise.
2. **Look at the work itself.** Open the file, read the code, or view the screenshot. Do not judge from a description alone.
3. **Compare.** For each pattern whose `format` matches the work, test its `detect` rule against what you see. Report a match only when you can point to the exact place.
4. **Report each match** with the pattern name and status, where it appears, and the fix from its `instead` guidance.
5. **Order findings** by status: `peak`, `rising`, `confirmed`, then `candidate`. Skip `fading` unless it is used heavily.
6. **Be honest when nothing matches.** Say so plainly. Do not invent findings.
7. **Finish with at most three changes** that would most improve the work, whether or not they came from a pattern.
