import fr from './fr.json';

/** Langues disponibles. Pour ajouter l'anglais : importer en.json et l'ajouter ici. */
export const ui = { fr } as const;
export type Lang = keyof typeof ui;
export const defaultLang: Lang = 'fr';

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  return (maybeLang in ui ? maybeLang : defaultLang) as Lang;
}

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: keyof (typeof ui)['fr'], vars: Record<string, string | number> = {}) {
    const dict = ui[lang] as Record<string, string>;
    let s = dict[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}

/** Préfixe d'URL pour une langue (vide pour la langue par défaut). */
export function localePath(path: string, lang: Lang = defaultLang) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}
