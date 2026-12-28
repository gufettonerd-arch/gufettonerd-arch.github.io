---
titolo: "Nazione Digitale"
descrizione: "Un esperimento sociale online che rifiuta le logiche del web commerciale. Niente algoritmi, niente engagement manipolativo, niente design persuasivo. Una comunità che decide autonomamente come evolve il sistema che la ospita."
stato: "live"
categoria: "Social"
data: 2025-03-01
rilevanza: 1
tag: ["social", "esperimento", "governance"]
commenti: true
---

[Vai al sito di Nazione Digitale →](https://digital-nation.taild695f7.ts.net)

## Il ragionamento

Quasi ogni piattaforma social esiste per massimizzare il tempo di permanenza degli utenti. L'interfaccia, le notifiche, i feed algoritmici — tutto è progettato per creare dipendenza. L'idea è costruire il contrario: un sistema che non vuole niente da te, che non ti manipola, e che evolve solo se la comunità lo decide collettivamente.

Non è utopia. È un esperimento con regole precise.

## Il Comandamento Zero

Il concetto centrale è la separazione netta tra chi costruisce tecnicamente il sistema ("l'Architetto") e chi ne decide l'evoluzione (la comunità). L'Architetto è un compilatore neutro: traduce in codice le decisioni prese tramite voto, senza esercitare veto estetico o ideologico. L'unica eccezione è la preservazione dell'integrità tecnica e legale del sistema.

In pratica: se la comunità vota per aggiungere una sezione meme, l'Architetto la costruisce. Senza opinioni.

## Come si decide cosa cambia

Non è un sondaggio. Un bot analizza i messaggi della comunità a partire dall'ultimo deploy e individua la richiesta dominante — il "rumore" più forte rispetto al rumore di fondo. Quella richiesta passa poi due filtri prima di diventare codice: fattibilità tecnica (risorse, limiti del framework) e fattibilità legale (GDPR, conformità). Solo a quel punto viene annunciata e schedulata — non implementata all'istante. Questa latenza è voluta: serve a separare il consenso reale da un picco emotivo del momento.

Cosa succede nei casi limite è altrettanto definito quanto il caso normale: stallo perfetto tra fazioni → nessuna azione, status quo; risorse insufficienti → notifica trasparente alla comunità, soluzione demandata al voto; passaggio da anonimato a identità → stop al logging massivo dei contenuti, non solo promessa ma comportamento di sistema. Lo spegnimento è un'opzione reale, non retorica, vincolata a tre condizioni esplicite (voto di maggioranza, insostenibilità economica, insostenibilità legale) — non a un mio giudizio estetico sul progetto.

## Le sfide che non sono tecniche

**Governance reale è difficile.** Dare potere decisionale reale a una comunità online significa anche accettarne le derive. Come si gestisce un voto che porta in direzioni sbagliate? Come si definisce "legale" in modo che non diventi un pretesto per bloccare tutto?

**L'estetica come posizione politica.** La shell della chat è volutamente nuda: nessuno stile imposto, niente avatar, niente animazioni, niente bolle di notifica — l'unico elemento scenico è l'ingresso. Su un monitor retro una pioggia verde compone il volto dell'Architetto, che dopo un tocco spiega a voce cosa si può fare (in inglese, con sottotitoli in italiano o in inglese). Per entrare si clicca una piccola figura al computer, in basso. È una scelta che filtra il pubblico in ingresso: chi cerca TikTok non atterrerà lì.

**La crescita organica o non cresce.** Il progetto rifiuta X/Twitter come canale. Reddit è l'unico vettore di promozione previsto. Funziona solo se l'idea è abbastanza radicale da diffondersi da sola.

## Cosa c'è già

Non è più solo un blueprint: il sistema è costruito e gira. I messaggi della comunità (il "rumore") vengono salvati e trasmessi in tempo reale, chi arriva tardi vede tutto quello che è stato detto prima, le notifiche di sistema funzionano, e l'algoritmo di consenso del blueprint — volume, analisi dello scarto tra richieste concorrenti, stallo 50/50 — è implementato con una classificazione semantica dei messaggi fatta da un LLM. Quel classificatore l'ho cambiato tre volte: due API cloud diverse, poi un modello locale.

Gli annunci dell'Architetto possono uscire in due lingue, e il sito mostra quella del visitatore. C'è anche una moderazione minima: per preservare l'integrità legale del sistema, l'Architetto può rimuovere un messaggio.

Stack: Java 25 con Spring Boot 3.5, Angular, PostgreSQL 18 (con JSONB per i dati non strutturati), Docker Compose, Caddy come reverse proxy, CI su GitHub Actions e una suite di test unitari. Gira self-hosted su un portatile di recupero, senza cloud, ed è già online ma non annunciato.

I parametri esatti dell'algoritmo di consenso e la strategia di lancio li tengo per me.

## Cosa è rimasto aperto

- Distribuzione: ancora nessuna. Reddit resta l'unico canale previsto.
- Governance reale: ancora non messa alla prova con una comunità vera.
- Classificatore semantico: tre iterazioni per arrivare a un modello locale, ma resta da vedere come regge con messaggi veri.

## Cosa rimane da capire

Se l'esperimento regge al primo contatto con utenti reali. Una comunità che governa se stessa è un'idea bella finché è piccola — poi diventa politica.
