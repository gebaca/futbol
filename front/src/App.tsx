import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { DemoPage } from './features/attendance/DemoPage';
import { inLang, lang, tr } from './lang';
import { DesignSystemPage } from './pages/DesignSystemPage';

const titles: Record<string, string> = {
  '/demo': tr('“Dani should be there”: working demo', '«Dani tendría que estar ahí»: demo funcional'),
  '/design-system': tr('Design system: football academy app', 'Sistema de diseño: app para academias de fútbol'),
};

const links = [
  { path: '/demo', text: 'Demo' },
  { path: '/design-system', text: tr('Design system', 'Sistema de diseño') },
  { path: '/case-study/', text: tr('Case study', 'Caso de estudio') },
];

/** The page being shown, without its language. */
const currentPath = () => window.location.pathname.replace(/\/$/, '').replace(/\/es$/, '') || '/demo';

function App() {
  const [path, setPath] = useState(currentPath);
  const title = titles[path] ?? tr('Page not found', 'Página no encontrada');
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;
  }, [title]);
  useEffect(() => {
    const back = () => flushSync(() => setPath(currentPath()));
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  /** The demo and the design system change in place. Other links, and links opened in a new tab, load as usual. */
  const go = (event: MouseEvent, next: string) => {
    if (!titles[next] || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (next === path) return;
    const change = () => {
      window.history.pushState(null, '', inLang(next));
      flushSync(() => setPath(next));
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    };
    if ('startViewTransition' in document) document.startViewTransition(change);
    else change();
  };

  const linkStyle = 'type-control flex min-h-12 items-center';
  return (
    <>
      <nav
        aria-label={tr('Pages', 'Páginas')}
        className='site-nav flex flex-wrap gap-x-6 bg-bar px-5 text-on-bar lg:px-6'
      >
        {links.map((link) => (
          <a
            key={link.path}
            href={inLang(link.path)}
            aria-current={path === link.path ? 'page' : undefined}
            onClick={(event) => go(event, link.path)}
            className={linkStyle}
          >
            {link.text}
            {path === link.path && <span className='nav-mark' />}
          </a>
        ))}
        <a href={lang === 'es' ? path : `${path}/es`} lang={tr('es', 'en')} hrefLang={tr('es', 'en')} className={`${linkStyle} ml-auto`}>
          {tr('Español', 'English')}
        </a>
      </nav>
      {path === '/design-system' ? <DesignSystemPage /> : path === '/demo' ? <DemoPage /> : (
        <main className='px-5 pt-6 lg:px-6'>
          <h1 className='text-4xl leading-none font-extrabold'>{tr("This page doesn't exist", 'Esta página no existe')}</h1>
          <p className='mt-3 text-lg'>{tr('Go to:', 'Ir a:')}</p>
          <ul>
            {links.map((link) => <li key={link.path}><a href={inLang(link.path)} className='flex min-h-12 items-center text-lg underline'>{link.text}</a></li>)}
          </ul>
        </main>
      )}
    </>
  );
}

export default App;
