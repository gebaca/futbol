import { useEffect } from 'react';
import { DemoPage } from './features/attendance/DemoPage';
import { DesignSystemPage } from './pages/DesignSystemPage';

const titles: Record<string, string> = {
  '/demo': '“Dani should be there”: working demo',
  '/design-system': 'Design system: football academy app',
};

const links = [
  { path: '/demo', text: 'Demo' },
  { path: '/design-system', text: 'Design system' },
  { path: '/case-study/', text: 'Case study' },
];

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/demo';
  const title = titles[path] ?? 'Page not found';
  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <>
      <nav
        aria-label='Pages'
        className='flex flex-wrap gap-x-6 bg-bar px-5 text-on-bar lg:px-6'
      >
        {links.map((link) => (
          <a
            key={link.path}
            href={link.path}
            aria-current={path === link.path ? 'page' : undefined}
            className='type-control flex min-h-12 items-center border-b-4 border-transparent hover:underline aria-[current=page]:border-attention'
          >
            {link.text}
          </a>
        ))}
      </nav>
      {path === '/design-system' ? <DesignSystemPage /> : path === '/demo' ? <DemoPage /> : (
        <main className='px-5 pt-6 lg:px-6'>
          <h1 className='text-4xl leading-none font-extrabold'>This page doesn't exist</h1>
          <p className='mt-3 text-lg'>Go to the <a href='/demo' className='underline'>demo</a>, the <a href='/design-system' className='underline'>design system</a> or the <a href='/case-study/' className='underline'>case study</a>.</p>
        </main>
      )}
    </>
  );
}

export default App;
