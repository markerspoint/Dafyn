import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastProvider, useLocation } from './lib.jsx';
import Docs from './pages/Docs.jsx';
import Icons from './pages/Icons.jsx';
import Landing from './pages/Landing.jsx';
import './styles.css';

function App() {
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
