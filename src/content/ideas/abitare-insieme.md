---
titolo: "Abitare Insieme"
descrizione: "App per gestire le finanze condivise di coppia: movimenti entrata/uscita, riepilogo di chi deve quanto a chi, grafici, lista della spesa e attività di casa con notifiche push. In uso tutti i giorni."
stato: "completata"
categoria: "Personale"
data: 2026-09-01
rilevanza: 5
tag: ["finanze", "personale", "Angular", "Supabase"]
commenti: true
---

**[Prova la demo](/demo/abitare-insieme/)**: si apre nel browser, senza registrazione. I dati sono inventati e restano sul tuo dispositivo: ricaricando la pagina si riparte da capo.

## Il problema

Vivere insieme significa fare i conti insieme. Fogli condivisi su Drive, screenshot, "ti rimborso dopo" — tutto scomodo. Volevo qualcosa di veloce da aprire sul telefono, che tenesse traccia di chi ha pagato cosa e dividesse il conto senza pensarci.

## Cosa fa

**Movimenti:** entrate e uscite con data, descrizione, importo, chi ha pagato e categoria. La home mostra il mese corrente, con filtri per periodo, categoria e persona.

**Riepilogo:** per il periodo scelto, quanto ha speso ognuno, le uscite per categoria e chi deve quanto a chi. Le spese comuni si dividono in proporzione alle entrate.

**Grafici:** andamento delle uscite nel tempo, ripartizione per categoria.

**Lista della spesa:** voci da comprare con spunta al momento dell'acquisto. Le spuntate si svuotano in blocco. Real-time: se una aggiunge qualcosa, l'altra lo vede subito.

**Attività:** le cose da fare in casa, libere, con scadenza o periodiche, anche più volte al giorno. Ognuna può essere assegnata a uno dei due o a entrambi.

**Notifiche push:** avviso alla persona assegnata quando un'attività sta per scadere.

## Stack

Angular 22 standalone, Supabase per auth, database Postgres con row-level security (solo noi due possiamo leggere e scrivere, chiunque altro resta fuori), realtime subscriptions per lista della spesa e attività, una Edge Function richiamata da un cron per le notifiche push. Deploy come sito statico su Cloudflare Workers.

## Cosa ho imparato

Con Supabase le policy RLS non bastano: servono anche i permessi espliciti sulle tabelle, perfino per il ruolo di servizio usato dalla Edge Function. Le notifiche push sono state il pezzo più lungo: chiavi VAPID, iscrizione di ogni telefono, cron e controllo per non mandare due volte lo stesso avviso.

Nessun backend custom: tutto vive tra il database, con le sue policy e una funzione SQL, e una sola Edge Function. Il codebase è piccolo e manutenibile da una persona sola.
