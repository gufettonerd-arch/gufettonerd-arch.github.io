---
titolo: "self-mapping: Claude Code carica solo ciò che serve"
descrizione: "Un plugin per Claude Code: mappa del repo a livelli per non rileggere tutto il codice, e un'analisi settimanale che impara come lavoro e propone skill, da approvare una a una."
stato: "in-sviluppo"
categoria: "AI Tooling"
data: 2027-01-02
rilevanza: 4
tag: ["Claude Code", "AI", "plugin", "produttività", "open source"]
commenti: true
---

## Il ragionamento

Ogni sessione ripartiva da zero: rileggere il codice per capire il progetto, caricare skill che lì non servivano, ripetere le stesse correzioni. Tutto contesto sprecato.

## Cosa fa

- **Mappa del repo a livelli**: un indice breve, e il dettaglio di un'area solo quando ci si lavora.
- **Controllo di freschezza**: a fine turno, se il codice è più recente della mappa, va aggiornata. Una mappa vecchia inganna più di nessuna mappa.
- **Analisi settimanale**: uno script riassume le sessioni nuove e Claude propone skill da creare, cambiare o togliere. Nulla si applica senza un mio sì.
- **Controllo online**: dopo un deploy, verifica che la versione nuova sia davvero servita.

## Le sfide che non mi aspettavo

Contare le ripetizioni è meno ovvio di quanto sembri: le sessioni riprese copiano la storia e gonfiano i numeri, e un'analisi che vede solo le righe nuove non arriva mai alla soglia per un lavoro fatto una volta a settimana. Anche il filtro di chiavi e password è stato allargato dopo una revisione, e resta incompleto per natura.

## Cosa rimane da capire

Se le proposte settimanali sono davvero utili nel tempo, e quanti token si risparmiano: non l'ho ancora misurato. Provato solo su Windows.

Codice su [GitHub](https://github.com/gufettonerd-arch/self-mapping).
