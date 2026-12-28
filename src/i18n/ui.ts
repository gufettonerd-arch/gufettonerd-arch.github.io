export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'it';

export const dateLocale: Record<Lang, string> = { it: 'it-IT', en: 'en-GB' };

export const ui = {
  it: {
    navHome: 'chi sono',
    navIdeas: 'idee',
    switchLabel: 'EN',
    switchTitle: 'Switch to English',
    siteName: 'Federico Casciero',
    ideasTitle: 'Idee — Federico Casciero',
    ideasDescription: 'Il parcheggio delle idee di Federico Casciero.',
    ideasHeading: 'Parcheggio delle idee',
    ideasIntro:
      'Un posto dove metto le idee prima che svaniscano. Non tutte diventeranno qualcosa, ma meritano un posto dove aspettare.',
    statTotal: 'totale',
    statToBe: 'to be',
    statParked: 'parcheggiate',
    statInProgress: 'in sviluppo',
    statLive: 'live',
    statDone: 'completate',
    stato: {
      'to-be': 'to be',
      parcheggiata: 'parcheggiata',
      'in-sviluppo': 'in sviluppo',
      live: 'live',
      completata: 'completata',
      abbandonata: 'abbandonata',
    },
    back: '← torna alle idee',
    parkedOn: 'Parcheggiata il',
    ideaTitleSuffix: 'Idee',
    demoTryAs: 'Prova la demo come',
    demoCouple: 'Sposi',
    demoGuest: 'Invitato',
    demoClose: 'Chiudi ✕',
    demoTitle: 'Demo',
    giscusLabel: 'discussione',
    giscusIntro:
      "Hai una correzione, un'integrazione o vuoi espandere questo ragionamento? Commenta qui sotto — serve un account GitHub.",
    giscusLang: 'it',
  },
  en: {
    navHome: 'about',
    navIdeas: 'ideas',
    switchLabel: 'IT',
    switchTitle: 'Passa all\'italiano',
    siteName: 'Federico Casciero',
    ideasTitle: 'Ideas — Federico Casciero',
    ideasDescription: "Federico Casciero's idea parking lot.",
    ideasHeading: 'Idea parking lot',
    ideasIntro:
      "A place where I put ideas before they fade. Not all of them will become something, but they deserve somewhere to wait.",
    statTotal: 'total',
    statToBe: 'to be',
    statParked: 'parked',
    statInProgress: 'in progress',
    statLive: 'live',
    statDone: 'completed',
    stato: {
      'to-be': 'to be',
      parcheggiata: 'parked',
      'in-sviluppo': 'in progress',
      live: 'live',
      completata: 'completed',
      abbandonata: 'abandoned',
    },
    back: '← back to ideas',
    parkedOn: 'Parked on',
    ideaTitleSuffix: 'Ideas',
    demoTryAs: 'Try the demo as',
    demoCouple: 'Couple',
    demoGuest: 'Guest',
    demoClose: 'Close ✕',
    demoTitle: 'Demo',
    giscusLabel: 'discussion',
    giscusIntro:
      'Have a correction, an addition, or want to expand on this line of thought? Comment below — a GitHub account is required.',
    giscusLang: 'en',
  },
} as const;

export type Stato = keyof (typeof ui)['it']['stato'];

export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split('/')[1];
  return first === 'en' ? 'en' : 'it';
}

// Le due lingue hanno slug diversi per la sezione idee: it /idee, en /en/ideas.
const ideasSegment: Record<Lang, string> = { it: 'idee', en: 'ideas' };

export function homePath(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}

export function ideasPath(lang: Lang): string {
  return lang === 'en' ? `/en/${ideasSegment.en}` : `/${ideasSegment.it}`;
}

export function ideaPath(lang: Lang, id: string): string {
  return `${ideasPath(lang)}/${id}`;
}

/** Percorso equivalente nell'altra lingua, per switch e hreflang. */
export function pathInLang(url: URL, target: Lang): string {
  const parts = url.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  if (parts[0] === 'en') parts.shift();
  const [section, ...rest] = parts;
  if (!section) return homePath(target);
  if (section === ideasSegment.it || section === ideasSegment.en) {
    return [ideasPath(target), ...rest].join('/');
  }
  return homePath(target);
}
