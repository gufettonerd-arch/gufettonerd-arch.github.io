import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

export type LocalizedIdea = {
  id: string;
  /** Voce di contenuto da renderizzare: la traduzione se esiste, altrimenti l'originale italiano. */
  entry: CollectionEntry<'ideas'> | CollectionEntry<'ideasEn'>;
  titolo: string;
  descrizione: string;
  categoria: string;
  tag: string[];
  stato: CollectionEntry<'ideas'>['data']['stato'];
  data: Date;
  rilevanza: number;
  demo?: string;
  commenti: boolean;
};

export async function getIdeas(lang: Lang): Promise<LocalizedIdea[]> {
  const base = await getCollection('ideas');
  const translated = new Map(
    lang === 'en' ? (await getCollection('ideasEn')).map(e => [e.id, e]) : [],
  );

  return base
    .map(idea => {
      const tr = translated.get(idea.id);
      return {
        id: idea.id,
        entry: tr ?? idea,
        titolo: tr?.data.titolo ?? idea.data.titolo,
        descrizione: tr?.data.descrizione ?? idea.data.descrizione,
        categoria: tr?.data.categoria ?? idea.data.categoria,
        tag: tr?.data.tag ?? idea.data.tag,
        stato: idea.data.stato,
        data: idea.data.data,
        rilevanza: idea.data.rilevanza,
        demo: idea.data.demo,
        commenti: idea.data.commenti,
      };
    })
    .sort((a, b) => a.rilevanza - b.rilevanza || b.data.getTime() - a.data.getTime());
}
