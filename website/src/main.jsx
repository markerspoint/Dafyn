import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastProvider, useLocation } from './lib.jsx';
import Docs from './pages/Docs.jsx';
import Icons from './pages/Icons.jsx';
import Landing from './pages/Landing.jsx';
import './styles.css';

// What fades in when it scrolls into view, on every page.
const FADE = '.reveal, .article > *, .grid > .cell';

function useScrollFade() {
  useEffect(() => {
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.dataset.visible = '';
        io.unobserve(e.target);
      }
    });
    const scan = () => document.querySelectorAll(FADE).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if ('visible' in el.dataset) return;
      el.dataset.reveal = '';
      io.observe(el);
    });
    scan();
    // Pages, search results and docs content render later, so watch for new elements.
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); };
  }, []);
}

function App() {
  useScrollFade();
  const location = useLocation();
  const path = location.split('?')[0].replace(/\/+$/, '') || '/';
  if (path === '/icons') return <Icons key="icons" />;
  if (path === '/docs' || path.startsWith('/docs/')) return <Docs path={path} />;
  return <Landing />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
