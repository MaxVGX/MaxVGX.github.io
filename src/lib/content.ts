import { getCollection, type CollectionEntry } from 'astro:content';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { defaultLang, type Lang } from '../i18n/utils';

export type Projet = CollectionEntry<'projets'> & { slug: string; lang: Lang };

/** L'identifiant d'un projet est « fr/mon-projet/index » ou « fr/mon-projet ». */
function parseId(id: string) {
  const parts = id.split('/').filter((p) => p && p !== 'index');
  return { lang: parts[0] as Lang, slug: parts[1] ?? parts[0] };
}

export async function getProjets(lang: Lang = defaultLang): Promise<Projet[]> {
  const all = await getCollection('projets', (e) => !e.data.brouillon);
  return all
    .map((e) => ({ ...e, ...parseId(e.id) }))
    .filter((e) => e.lang === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

type PageName = 'site' | 'accueil' | 'competences' | 'parcours' | 'contact';

export async function getPage<N extends PageName>(name: N, lang: Lang = defaultLang) {
  const all = await getCollection(name);
  const entry =
    all.find((e) => e.id.startsWith(`${lang}/`)) ??
    all.find((e) => e.id.startsWith(`${defaultLang}/`));
  if (!entry) throw new Error(`Fichier de contenu manquant : src/content/pages/${lang}/${name}.yml`);
  return entry.data as CollectionEntry<N>['data'];
}

/** Normalise un nom de technologie pour comparer « Modbus TCP » et « modbus tcp ». */
export const normTech = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

let processor: Awaited<ReturnType<typeof createMarkdownProcessor>> | undefined;
/** Convertit un champ Markdown (saisi dans /admin) en HTML, au build. */
export async function md(source: string | undefined) {
  if (!source) return '';
  processor ??= await createMarkdownProcessor({ syntaxHighlight: false });
  const { code } = await processor.render(source);
  return code;
}

/** Extrait l'identifiant d'une URL YouTube (watch, youtu.be, shorts, embed). */
export function youtubeId(url: string | undefined) {
  if (!url) return undefined;
  const m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m?.[1];
}

export const formatDate = (d: Date, lang: Lang = defaultLang) =>
  d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : lang, { month: 'long', year: 'numeric' });

