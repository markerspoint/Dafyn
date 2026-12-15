import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';

// Shortcut hint: ⌘ on Apple devices, Ctrl elsewhere.
export const MOD_KEY = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';

/* ---------- A tiny router: real paths, no library ---------- */
const listeners = new Set();
const subscribe = (fn) => {
  listeners.add(fn);
  window.addEventListener('popstate', fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('popstate', fn);
  };
};
export const navigate = (to) => {
  if (to === location.pathname + location.search + location.hash) return;
  history.pushState(null, '', to);
  listeners.forEach((fn) => fn());
  if (!to.includes('#')) window.scrollTo(0, 0);
};
export const useLocation = () => useSyncExternalStore(subscribe, () => location.pathname + location.search);

export function Link({ to, children, ...props }) {
  const external = /^https?:/.test(to);
  return (
    <a
      href={to}
      {...props}
      {...(external ? { rel: 'noopener' } : {})}
      onClick={(event) => {
        props.onClick?.(event);
        if (external || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

/* ---------- Icon data, fetched once ---------- */
let cache = null;
let pending = null;
const load = () => (pending ??= fetch('/data.json').then((r) => r.json()).then((data) => {
  data.byName = new Map(data.icons.map((icon) => [icon.n, icon]));
  cache = data;
  return data;
}));
/** Shortens text a person typed or pasted before echoing it back, e.g. in "No icons match …". */
export const shorten = (text, max = 32) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

export function useIcons() {
  const [data, setData] = useState(cache);
  useEffect(() => {
    if (!cache) load().then(setData);
  }, []);
  return data;
}

/** One Dafyn icon from the site's data, in a style: 0 line, 1 solid, 2 two-tone. */
export function Glyph({ icon, style = 0, size, className, title }) {
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '');
  if (!icon) return <span className={className} style={{ width: size, height: size, display: 'inline-block' }} />;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: icon.s[style].split('MASK').join(id) }}
    />
  );
}
export function NamedGlyph({ data, name, ...props }) {
  return <Glyph icon={data?.byName.get(name)} {...props} />;
}

/* ---------- Toast and copy ---------- */
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);
export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [on, setOn] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => setOn(false), 1600);
    return () => clearTimeout(timer);
  }, [on, message]);
  const show = (text) => {
    // A modal <dialog> sits in the top layer and would cover the toast; re-opening the popover puts it above.
    const el = box.current;
    if (el?.showPopover) {
      if (el.matches(':popover-open')) el.hidePopover();
      el.showPopover();
    }
    setMessage(text);
    setOn(true);
  };
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div ref={box} popover="manual" className={`toast${on ? ' is-on' : ''}`} role="status" aria-live="polite">{message}</div>
    </ToastContext.Provider>
  );
}
export function useCopy() {
  const toast = useToast();
  return async (text, done = 'Copied') => {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      toast('Copy failed: select the text instead');
    }
  };
}

/* ---------- Package-manager choice, remembered and shared ---------- */
export const MANAGERS = [
  ['pnpm', 'pnpm add dafyn'],
  ['yarn', 'yarn add dafyn'],
  ['npm', 'npm install dafyn'],
  ['bun', 'bun add dafyn'],
  ['deno', 'deno add npm:dafyn'],
];
const pmListeners = new Set();
let manager = (typeof localStorage !== 'undefined' && localStorage.getItem('dafyn-pm')) || 'pnpm';
export function useManager() {
  const value = useSyncExternalStore(
    (fn) => {
      pmListeners.add(fn);
      return () => pmListeners.delete(fn);
    },
    () => manager,
  );
  const set = (next) => {
    manager = next;
    localStorage.setItem('dafyn-pm', next);
    pmListeners.forEach((fn) => fn());
  };
  return [value, set];
}

/* ---------- Framework choice, remembered and shared ---------- */
export const FRAMEWORKS = {
  react: { label: 'React' },
  vue: { label: 'Vue' },
  svelte: { label: 'Svelte' },
  angular: { label: 'Angular' },
  web: { label: 'Web component' },
  svg: { label: 'Plain SVG' },
  android: { label: 'Android' },
};
const fwListeners = new Set();
let framework = (typeof localStorage !== 'undefined' && localStorage.getItem('dafyn-fw')) || 'react';
if (!FRAMEWORKS[framework]) framework = 'react';
export function useFramework() {
  const value = useSyncExternalStore(
    (fn) => {
      fwListeners.add(fn);
      return () => fwListeners.delete(fn);
    },
    () => framework,
  );
  const set = (next) => {
    if (!FRAMEWORKS[next]) return;
    framework = next;
    localStorage.setItem('dafyn-fw', next);
    fwListeners.forEach((fn) => fn());
  };
  return [value, set];
}
