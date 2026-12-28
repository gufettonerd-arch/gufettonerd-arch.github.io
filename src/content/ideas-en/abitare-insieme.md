---
titolo: "Abitare Insieme"
descrizione: "An app to manage a couple's shared finances: income and expenses, a summary of who owes what to whom, charts, a shopping list and household tasks with push notifications. In daily use."
categoria: "Personal"
tag: ["finance", "personal", "Angular", "Supabase"]
---

**[Try the demo](/demo/abitare-insieme/)**: it opens in the browser, no sign-up. The data is made up and stays on your device: reloading the page starts over. The demo interface is in Italian.

## The problem

Living together means doing the maths together. Shared spreadsheets on Drive, screenshots, "I'll pay you back later" — all awkward. I wanted something quick to open on the phone, that tracks who paid what and splits the bill without thinking about it.

## What it does

**Transactions:** income and expenses with date, description, amount, who paid and category. The home screen shows the current month, with filters by period, category and person.

**Summary:** for the chosen period, how much each person spent, expenses by category and who owes what to whom. Shared expenses are split in proportion to income.

**Charts:** spending trend over time, breakdown by category.

**Shopping list:** items to buy, ticked off at purchase. Ticked items are cleared in one go. Real-time: if one of us adds something, the other sees it immediately.

**Tasks:** things to do around the house — free-form, with a deadline or recurring, even several times a day. Each can be assigned to one of us or both.

**Push notifications:** an alert to the assigned person when a task is about to expire.

## Stack

Standalone Angular 22, Supabase for auth, a Postgres database with row-level security (only the two of us can read and write, everyone else is locked out), realtime subscriptions for the shopping list and tasks, and an Edge Function called by a cron job for push notifications. Deployed as a static site on Cloudflare Workers.

## What I learned

With Supabase, RLS policies are not enough: you also need explicit table permissions, even for the service role used by the Edge Function. Push notifications were the longest piece: VAPID keys, per-phone subscription, cron and a check to avoid sending the same alert twice.

No custom backend: everything lives in the database, with its policies and one SQL function, plus a single Edge Function. The codebase is small and maintainable by one person.
