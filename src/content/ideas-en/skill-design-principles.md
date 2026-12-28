---
titolo: "Claude Code skill: software design principles"
descrizione: "A skill for Claude Code — 20 design principles (SOLID, DDD, Value Object...) and a playbook for extracting code from a legacy god-class, tested on several real codebases, with a measure of when it triggers, and published as open source alongside ponytail."
categoria: "AI Tooling"
tag: ["Claude Code", "AI", "software design", "ponytail", "open source"]
---

## The reasoning

I had two personal markdown files — design principles (SOLID, DDD, Value Object, specific exceptions...) and a step-by-step playbook for extracting a flow from a legacy god-class without breaking it — born out of a real refactoring on a real Java project. Good for me, useless to Claude Code as long as they stayed two files on a desktop: no skill loaded them, no task consulted them before writing code.

The idea: turn them into a real skill. Not a summary, not an "improved prompt" — a file that Claude Code loads on its own when the task calls for it, with an operational checklist and 20 principles, each with a "when NOT to apply it" (the part almost every clean-code guide skips, and the one that prevents abuse once you are past the "I didn't know them" phase).

## How I got here

Once the skill was built, the obvious next step was: does it really work, or is it just well-written theory? I tested it on the [Wedding SaaS](/en/ideas/wedding-saas) project — the wedding platform I had already built as a proof of concept. Not a demo, a real codebase with a Spring Boot backend and an Angular frontend.

It found two real bugs. The first: a generic `RuntimeException` that a Java service threw for "user not found" was silently mapped to a 500 error instead of a 404 — found by reading the global exception handler, not guessed. Fixed and verified with the existing test suite. The second, on the frontend: a singleton Angular service holding the unread-notification count without resetting it on logout — a shared-state bug that survives across the wrong boundary, exactly the kind of thing a well-written checklist flags before it becomes a ticket.

Then I followed the whole extraction playbook — fourteen steps, not just the first two — on an Angular component that did too many things at once (pagination, upload, lightbox, ZIP export, moderation). Step 0 (map the dependencies before touching anything) discovered that another part of the app already had its own, slightly different copy of the same feature — exactly the situation that step exists for. The last step, added afterwards, is a fresh-eyes re-read of the finished class: some principles only become visible when the flow stands on its own, not during piece-by-piece extraction.

## The technical challenges I didn't expect

**Generalising without losing the substance.** The original documents were full of references to a specific Java project — class names, packages, build and data-access details. Rewriting them as principles genuinely reusable on any project, keeping concrete examples instead of diluting everything into generic pseudocode, was more delicate than I thought.

**A principle that didn't cover the real case.** The concurrency principle was written thinking only about the server (multiple threads on concurrent requests). Tested on frontend code, it did not cover a real bug I found there: client-side singleton state that survives a login/logout instead of an HTTP request. I had to rewrite the principle to cover both manifestations — same cause (shared state beyond its boundary), different symptoms depending on where the code runs. Direct proof that "applies to every language" has to be verified, not just declared.

**Making it coexist with ponytail**, the other skill active in the same session — the one pushing in the opposite direction, "the laziest code that works". The two seem to be in tension (one pushes to structure, the other to delete) but they keep each other in check: ponytail stops this skill from producing over-engineering applied without judgement, and this skill stops "YAGNI" from becoming an excuse not to test or not to isolate a fix. I published them together, with a dedicated README section explaining how they complete each other.

## From skill to plugin

Publishing it as a GitHub repo with a `SKILL.md` to clone by hand was fine for me, but it had a concrete limit: whoever installs it stays fixed at the cloned commit, with no updates. Meanwhile I also installed the same skill on Jarvis (my personal agent, not connected to Claude Code) without changing a character — the `SKILL.md` format follows the open agentskills.io standard, so what you write for one host works on the other. Direct proof that it was worth investing in the right format from the start instead of something specific to a single product.

To solve the update problem, I packaged it as a real Claude Code plugin (marketplace + manifest, installable with `/plugin install` instead of the manual clone) — the same structure ponytail uses, reduced to the essentials: no commands, no MCP server, just the skill.

Then I asked myself whether it was worth making it "always-on" like ponytail, which activates every session through a hook. Answer: only partly. I added a hook that runs at session start, checks whether the working folder looks like a real software project (a git repository, or a manifest file such as `package.json`/`pom.xml`/`go.mod`, searched also a couple of levels down to catch monorepos with separate `backend/`+`frontend/`), and only if so shows the operational checklist — read on the fly from the skill file, not duplicated, so it never drifts out of sync. The criterion remains deliberately rough: a session-start hook runs before you have even written your first message, so it cannot guess whether the task will really need the principles — I leave that to the model, as before.

## From September: more codebases, and when the skill triggers

I took the validation to real codebases that are very different from each other: besides the legacy application of the first rounds, a system with a completely different coupling style (one shared mutable object per class instead of ordinary calls between methods), a backend with a different kind of task — a real implementation, not an extraction — and other codebases in rounds 6 and 7.

After the first four rounds the result is less glamorous than I had hoped. The skill's repeatable effect is not finding correctness bugs that an attentive baseline misses: it is making explicit and checkable a judgement that was already good — an honest refactoring note, a step cited by number, an open question flagged instead of guessed. On a narrow task it is not visible at all. On a large one, baseline, skill session and no-instructions session all arrive at the same correct extraction: the contribution is the written trace, not the outcome.

Round 5 showed something different. All three sessions accepted the same false premise — that an integration step was unreachable and unverifiable in the environment — and built a stub around it. The skill did not notice it any more than the baseline did: the correction came only when the coordinating session checked the matter directly instead of trusting it. That is where the checklist item "verify before you build around it" came from.

Then the opposite question: not "does it apply it well?" but "does it switch on when needed?". I built a dataset of 48 queries (20 principles in two forms, plus 8 distractors) to measure whether the skill's description makes it fire. The first run was dirty: queries in the same session contaminated each other. I redid it with every query isolated, a first sweep at N=2 across all 20 principles. Where the skill did not fire I added signals to the description — concurrency and shared state, client-side singletons, DRY, the Law of Demeter, modular monolith, strategic DDD, Strangler Fig, readability, Fail Fast, Characterization Test, package by feature — and re-measured; the plugin reached 1.5.0. Some gaps closed, one stopped at what looks like a structural limit (3 queries out of 4). Extending to a third run the four principles that had fired once out of two, all four fired; one shared-state case, however, did not hold up on the third run.

One round 6 result was corrected after an N=2 replication that did not confirm it: a single run is not enough. The runbooks for the real rounds now also include a mandatory anonymisation checkpoint before publishing each report.

## What is still to be understood

The sample of *real* validation has grown beyond Wedding SaaS: two complete rounds on a genuine legacy Java application (an old web framework, a proprietary application server, non-UTF-8 encoding to preserve), not a project chosen to be convenient. A three-way comparison — baseline, with the skill active, and a session where I said nothing about the skill, to see whether it activates on its own. First round: baseline and with-skill converge almost identically on the same extraction task; the real divergence is between two sessions *both* with the skill active that interpret the scope differently — 36 lines moved versus over 1,400. Second round: I fixed the scope explicitly in the task to close that ambiguity, and it worked — but a new one emerged: how many of the real callers actually get updated to use the new code (0 of 3, 1 of 2, 3 of 3 depending on the session, identical task). The session without an explicit mention of the skill invoked it on its own in the first round but not in the second, on the same type of task — an inconsistency still to be understood, not yet explained.

The synthetic benchmark has reached completeness: all 20 principles (14 on code snippets, 6 on architectural scenarios), no longer just eight, each with four independent readings. The underlying result holds at scale: near-perfect recall on both arms, skill precision clearly above baseline. One limit remains genuinely open: on a DRY calibration case the model reasons by instance count rather than by meaning in a robust share of runs, even with the skill active — three different attempts to fix it in the principle's text, three verified failures, no fourth attempt planned until I have a truly different idea. A similar but subtler limit, instead, I closed: a case where the skill, while knowing the correct exception, argued that a specific snippet did not fall under it anyway — closed with a second targeted change to the principle's text, verified clean three times out of three after the fix.

The scoring method itself had a hole: a single verdict (flags / does not flag) confused "reasoned about the right point and concluded well" with "never looked at it, found something else that was true". Split into two axes — did it contradict the specific point, yes or no; did it address it explicitly or stay silent — and tested blind on five principles. A non-trivial result: on two (clean case files) the split matches the arm exactly, with-skill always explicit, baseline always silent — a real difference the old score hid. On another (the case file with the worst confound so far) no split, silence on both arms — the test noise overwhelms everyone equally. On yet another the opposite happened: with-skill reasoned more but reached the wrong conclusion. Four different stories from a single instrument, not one convenient confirmation.

I tested the hook logic in isolation (three scenarios: a repo with git at the root, a monorepo without git but with nested markers, a folder with nothing) but not inside a real Claude Code session — I had no way to start one from here.

The planned next step is a sequential campaign on real codebases, for which I have already written the runbook.

Code and documentation (in English) on [GitHub](https://github.com/gufettonerd-arch/software-design-principles). It should be installed together with [ponytail](https://github.com/DietrichGebert/ponytail), not instead of it.
