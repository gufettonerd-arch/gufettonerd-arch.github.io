---
titolo: "Digital Nation"
descrizione: "An online social experiment that rejects the logic of the commercial web. No algorithms, no manipulative engagement, no persuasive design. A community that decides on its own how the system hosting it evolves."
categoria: "Social"
tag: ["social", "experiment", "governance"]
---

[Go to the Digital Nation site →](https://digital-nation.taild695f7.ts.net)

## The reasoning

Almost every social platform exists to maximise the time users spend on it. The interface, the notifications, the algorithmic feeds — everything is designed to create dependence. The idea is to build the opposite: a system that wants nothing from you, that does not manipulate you, and that evolves only if the community collectively decides so.

It is not utopia. It is an experiment with precise rules.

## Commandment Zero

The central concept is a sharp separation between whoever technically builds the system ("the Architect") and whoever decides its evolution (the community). The Architect is a neutral compiler: it translates into code the decisions made by vote, without exercising any aesthetic or ideological veto. The only exception is preserving the technical and legal integrity of the system.

In practice: if the community votes to add a meme section, the Architect builds it. No opinions.

## How change is decided

It is not a poll. A bot analyses the community's messages since the last deploy and identifies the dominant request — the strongest "noise" against the background noise. That request then passes two filters before becoming code: technical feasibility (resources, framework limits) and legal feasibility (GDPR, compliance). Only then is it announced and scheduled — not implemented instantly. This latency is deliberate: it separates real consensus from an emotional spike of the moment.

What happens in edge cases is defined as precisely as the normal case: a perfect deadlock between factions → no action, status quo; insufficient resources → transparent notice to the community, solution left to a vote; moving from anonymity to identity → an end to mass logging of content, not just a promise but system behaviour. Shutdown is a real option, not a rhetorical one, bound to three explicit conditions (majority vote, economic unsustainability, legal unsustainability) — not to my aesthetic judgement of the project.

## The challenges that are not technical

**Real governance is hard.** Giving real decision-making power to an online community also means accepting its excesses. How do you handle a vote that leads in the wrong direction? How do you define "legal" so that it does not become a pretext to block everything?

**Aesthetics as a political position.** The chat shell is deliberately bare: no imposed style, no avatars, no animations, no notification bubbles — the only scenic element is the entrance. On a retro monitor a green rain composes the Architect's face, which after a tap explains out loud what can be done (in English, with subtitles in Italian or English). To enter, you click a small figure at a computer, at the bottom. It is a choice that filters the incoming audience: whoever is looking for TikTok will not land there.

**Growth is organic or it does not happen.** The project rejects X/Twitter as a channel. Reddit is the only planned promotion vector. It works only if the idea is radical enough to spread on its own.

## What already exists

It is no longer just a blueprint: the system is built and running. Community messages (the "noise") are saved and streamed in real time, latecomers see everything that was said before, system notifications work, and the blueprint's consensus algorithm — volume, analysis of the gap between competing requests, 50/50 deadlock — is implemented with a semantic classification of messages done by an LLM. I changed that classifier three times: two different cloud APIs, then a local model.

The Architect's announcements can go out in two languages, and the site shows the visitor's own. There is also minimal moderation: to preserve the system's legal integrity, the Architect can remove a message.

Stack: Java 25 with Spring Boot 3.5, Angular, PostgreSQL 18 (with JSONB for unstructured data), Docker Compose, Caddy as reverse proxy, CI on GitHub Actions and a suite of unit tests. It runs self-hosted on a recycled laptop, with no cloud, and is already online but not announced.

I'm keeping the exact parameters of the consensus algorithm and the launch strategy to myself.

## What has been left open

- Distribution: none yet. Reddit remains the only planned channel.
- Real governance: not yet tested with a real community.
- Semantic classifier: three iterations to get to a local model, but it remains to be seen how it holds up with real messages.

## What is still to be understood

Whether the experiment survives first contact with real users. A community that governs itself is a beautiful idea as long as it is small — then it becomes politics.
