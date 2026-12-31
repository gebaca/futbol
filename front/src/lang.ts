// Each language has its own address, so changing language loads a new page and this never changes while one is open.
export const lang: 'en' | 'es' = /\/es\/?$/.test(window.location.pathname) ? 'es' : 'en';

/** Both languages, written side by side so neither is forgotten. */
export const tr = <T,>(en: T, es: T): T => (lang === 'es' ? es : en);

/** The same page address in the language being read. */
export const inLang = (path: string) => {
  if (lang === 'en') return path;
  return path.endsWith('/') ? `${path}es/` : `${path}/es`;
};
