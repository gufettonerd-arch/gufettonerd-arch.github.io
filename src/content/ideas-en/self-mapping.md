---
titolo: "self-mapping: Claude Code loads only what it needs"
descrizione: "A Claude Code plugin: a layered repo map so the whole codebase is not re-read, and a weekly analysis that learns how I work and proposes skills, approved one by one."
categoria: "AI Tooling"
tag: ["Claude Code", "AI", "plugin", "productivity", "open source"]
---

## The reasoning

Every session started from scratch: re-reading code to understand the project, loading skills that were useless there, repeating the same corrections. All wasted context.

## What it does

- **Layered repo map**: a short index, and the detail of an area only when working on it.
- **Freshness check**: at the end of a turn, if the code is newer than the map, the map gets updated. A stale map misleads more than no map.
- **Weekly analysis**: a script digests new sessions and Claude proposes skills to create, change or remove. Nothing is applied without my yes.
- **Online check**: after a deploy, verifies that the new version is actually being served.

## Challenges I didn't expect

Counting repetitions is less obvious than it looks: resumed sessions copy their history and inflate the numbers, and an analysis that only sees new lines never reaches the threshold for a job done once a week. The key and password filter was also widened after a review, and is incomplete by nature.

## Still to be understood

Whether the weekly proposals stay useful over time, and how many tokens are saved: not measured yet. Tested on Windows only.

Code on [GitHub](https://github.com/gufettonerd-arch/self-mapping).
