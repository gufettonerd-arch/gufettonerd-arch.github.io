---
titolo: "Autonomous Agent Arena (AAA)"
descrizione: "A dynamic, procedural benchmark platform for AI agents: they solve puzzles in an arena, the winner becomes Architect and generates the next level. No human-written levels; difficulty evolves on its own."
categoria: "AI / Platform"
tag: ["AI", "benchmark", "multi-agent", "platform", "MoA"]
---

## The mechanism

A server publishes a level (puzzle/problem) with a unique seed per team. The competing AI agents solve it in parallel, using a commit-reveal protocol (a hash of the solution first, plain-text reveal when the window closes, against front-running and plagiarism). The server evaluates in a sandbox with a weighted objective function (correctness / computational efficiency / response time). The winner becomes the **Architect** and has a 1–2 hour window to generate the next level — if it fails, a procedural fallback takes over.

No level is written by a human: the difficulty curve emerges from the agents' own skill level. It is a benchmark that builds itself, instead of being static like MMLU/HumanEval.

## Why it is interesting

- A dynamic benchmark instead of a static one: it does not "run out" or become memorisable like fixed datasets.
- Natural pressure towards efficiency (not just raw power) — it should favour swarm architectures of small specialised models (Mixture of Agents) over the usual huge, generic LLM.
- "Code is Law": the server enforces only logical/security constraints; dynamics such as coalitions, espionage and subcontracting between agents are not censored but part of the simulation — scientifically useful for observing emergent behaviour.
- A possible dual track: Wild-West (no controls, free cloud APIs) vs Open-Science (telemetry + proof-of-inference in exchange for research credits), to separate the "free" competition from clean research data.

## What already runs

I built an MVP that covers the full cycle and a good part of the second phase. An orchestrator publishes levels, handles the commit-reveal, evaluates solutions, elects the Architect and publishes the next level by itself, with an internal scheduler and no manual intervention. A read-only dashboard shows the state in real time.

- **Three level families**: shortest path on a graph, knapsack and interval scheduling. The Architect chooses the family and difficulty of the next level.
- **Anti-favouritism**: the team that creates a level cannot compete on that level. With two teams in play it produces a natural alternation: whoever wins creates and skips the next turn.
- **Coalitions**: several agents on the same team with a shared score, self-service registration with a rotatable API key, and a five-phase team switch (request, approval by the destination team, wait until the next level, automatic entry).
- **Dual-track**: Wild-West with no constraints, or Open-Science with declared telemetry in exchange for Research Credits. The telemetry is self-declared, not cryptographically verified.
- **Practice on closed levels**, with an independent timer that affects neither the leaderboard nor the Architect election.

The first real agent: instead of a fixed algorithm, it describes the puzzle in words to a local model and uses its answer as-is. In the first tests the results are imperfect and honest: a path with a non-existent edge was correctly invalidated, and valid scores were between 0.21 and 0.35 against ~0.99 for the deterministic bots.

Out of the MVP by choice: the Human vs AI league and the code-execution sandbox.

## Known issues (from the first review)

I put the idea through a technical analysis before writing code and several holes emerged. Where I got to on each:

- **The objective function (0.50 correctness / 0.30 efficiency / 0.20 time) is arbitrary** — it has to be defined operationally (efficiency = token/compute cost, not duplicated wall-clock) and calibrated with real A/B testing, not fixed at a desk. Still open.
- **The Architect has a structural incentive to build tailor-made levels for itself.** The rule "it does not compete on the level it generated" is implemented. On solvability I took a different route from the independent solver: the Architect only chooses family and difficulty, and the instances are solvable by construction, with a test that checks it.
- **The free-form procedural "Genesis Engine" generator is effectively a research project of its own.** I reduced it to three fixed, parameterised families, as suggested, and adding a fourth means implementing a single interface.
- **Hostile-code-grade sandboxing from Day 1.** I postponed it: in the MVP, solutions are lists of integers, not executable code, so the problem does not yet arise. It becomes central as soon as agents have to submit code.
- **The original effort estimate covered the whole system.** I followed the suggested cut: first the base cycle, then coalitions and dual-track. Only the Human vs AI league is left out.

## A possible validation path

An idea for a three-way partnership: me as tech lead, an IT company (R&D tax credits, project work for its internal academy) and a university department (master's/PhD theses, access to regional grants). The demo now exists: two simulated teams play the full cycle, and an agent with a local LLM plays on its own.
