# Sito personale

CV e "parcheggio delle idee" di Federico Casciero. Sito statico costruito con [Astro](https://astro.build).

## Struttura

- `src/pages/index.astro`: home con stack, esperienza, formazione.
- `src/pages/idee.astro` e `src/pages/idee/[id].astro`: elenco e pagina di ogni idea.
- `src/content/ideas/*.md`: una idea per file (titolo, stato, categoria, tag nel frontmatter). Lo schema è in `src/content.config.ts`.
- `src/components/Giscus.astro`: commenti sulle idee con `commenti: true`.

## Comandi

| Comando           | Azione                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Installa le dipendenze                  |
| `npm run dev`     | Server locale su `localhost:4321`       |
| `npm run build`   | Genera il sito in `./dist/`             |
| `npm run preview` | Anteprima locale della build            |

Il deploy parte da solo a ogni push su `main` (`.github/workflows/deploy.yml`).
