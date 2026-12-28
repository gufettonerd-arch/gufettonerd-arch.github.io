---
titolo: "Wedding SaaS"
descrizione: "A B2B platform for wedding planners and agencies. A historically under-digitised market, with attractive margins for whoever brings serious tools."
categoria: "SaaS"
tag: ["SaaS", "B2B", "wedding"]
---

## The reasoning

The wedding industry moves serious money but still runs on Excel, WhatsApp and printed sheets. Existing software is either too expensive for small planners or a huge management suite built for structured agencies. The space in between is almost empty.

## How I got here

I built a real version for personal use — a proof of concept that let me feel first-hand the complexity of the domain: multi-role access management, communication with guests, high-quality media, reliability for events that cannot be postponed.

## The technical challenges I didn't expect

**Heavy media on limited hardware.** RAW photos and 4K video on a machine with a 2013 spinning hard disk force you to rethink every assumption about processing: no server-side compression, an architecture designed for slow I/O, SQLite in WAL mode to survive sudden shutdowns (battery at 6%).

**Zero-budget deploy.** No cloud, no spend. The solution: Cloudflare Tunnel for public exposure without opening router ports, Tailscale for internal communication, Syncthing for real-time media backup. The infrastructure can be reproduced in under half an hour.

**Simplicity as an architectural constraint.** Monolith, SQLite, Docker Compose with standard images. No dependency on external services that could change their pricing. The system must be able to run on any laptop with Ubuntu.

## What is still open

Whether it makes sense as a pure SaaS or as a white-label product for agencies. The B2B model is interesting but requires integration with planners' existing workflows, which are very heterogeneous.

I'm keeping the implementation details to myself.
