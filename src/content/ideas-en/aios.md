---
titolo: "AIOS"
descrizione: "A bare-metal operating system that optimises itself for the silicon it runs on and learns from the one user who uses it — no host OS underneath, no permanent interfaces, no data leaving the machine."
categoria: "OS / Systems"
tag: ["OS", "systems", "AI", "Rust", "open-source"]
---

## The reasoning

Every modern operating system is written to run on generic hardware, with universal interfaces, for undefined users. The result is software full of compromises nobody ever explicitly asked for. The idea is the opposite: an OS that specialises on the physical chip it runs on, generates interfaces only at the moment they are needed and tears them down when you are done, and builds a profile of the single user who uses it — without ever sharing that profile with anyone.

No host OS underneath. No always-on graphical interface. No data leaving the machine.

## How it works (high level)

The system has two distinct layers that evolve independently.

The first is the **body**: the kernel's internal representation, continuously optimised through rewrites verified against a real benchmark suite. It does not prove in advance that a change is faster — it measures. Semantically equivalent rewrites are verified once and then applied efficiently. The optimisation profile that emerges is specific to that silicon — it is not directly transferable to another CPU.

The second is the **self**: a persistent record of which actions the user takes, how often, with which parameters. This part is not optimised for hardware, it adapts to a person. And it always stays local.

When you change machine, you take the self with you. The new hardware builds its own body; you graft your usage history on top. Personalisation travels, machine code does not.

## Ephemeral interfaces

The OS has no "open" UI. When you express an intent — play a file, read a document, write a text — the system instantiates only the services needed, builds the minimal interface to fulfil that request, and tears it down when you are done. It is the same pattern as serverless architectures, applied at the operating-system level instead of the cloud.

The scope limit is deliberate: implementing a full web browser would be a project an order of magnitude bigger than the rest of the OS put together. v1 covers an explicit, narrow set of intents through direct data access, not through HTML rendering.

## A deliberately narrow starting point

The initial phase takes place on old hardware with severe resource limits — a constraint that forces simplicity instead of allowing efficiency problems to be postponed to more powerful hardware. From there it generalises to other architectures incrementally, in the order in which adoption grows, not in the order that looks most ambitious on paper.

## The distribution model

Federated open source. The central repository distributes "body" profiles per architecture; the user's "self" profile never leaves the local machine. Whoever wants to contribute submits optimisation patches that pass CI before merging — the same mechanism as any serious open-source project. Whoever prefers to stay offline optimises only for themselves.

## What is still open

Whether the performance gain achievable through automatic rewriting on fixed hardware is significant enough to justify the engine's complexity. And whether an on-demand ephemeral interface is a user experience people find liberating or simply inconvenient.
