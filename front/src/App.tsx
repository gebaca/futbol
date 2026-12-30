import { DemoPage } from './features/attendance/DemoPage';
import { DesignSystemPage } from './pages/DesignSystemPage';

const links = [
  { path: '/demo', text: 'Demo' },
  { path: '/design-system', text: 'Design system' },
];

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/demo';
  return (
    <>
      <nav aria-label="Pages" className="flex gap-6 bg-bar px-5 text-on-bar lg:px-6">
        {links.map((link) => (
          <a key={link.path} href={link.path} aria-current={path === link.path ? 'page' : undefined} className="type-control flex min-h-12 items-center border-b-4 border-transparent hover:underline aria-[current=page]:border-attention">{link.text}</a>
        ))}
      </nav>
      {path === '/design-system' ? <DesignSystemPage /> : <DemoPage />}
    </>
  );
}

export default App;
