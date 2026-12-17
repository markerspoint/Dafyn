import { useEffect, useRef, useState } from 'react';
import { FRAMEWORKS, Link, MANAGERS, useCopy, useManager } from '../lib.jsx';
import { highlight } from '../highlight.js';

export const CopyIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="8" y="8" width="12" height="12" rx="3" />
      <path d="M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1" />
    </g>
  </svg>
);

export function Header({ current }) {
  return (
    <header className="top">
      <Link className="brand" to="/" aria-label="Dafyn home">
        <span className="brand-mark" aria-hidden="true" />
        Dafyn
      </Link>
      <nav className="links" aria-label="Site">
        <Link to="/icons" aria-current={current === 'icons' ? 'page' : undefined}>Icons</Link>
        <Link to="/docs" aria-current={current === 'docs' ? 'page' : undefined}>Docs</Link>
        <Link to="https://github.com/markerspoint/Dafyn">GitHub</Link>
        <ThemeButton />
      </nav>
    </header>
  );
}

/** Light by default; dark only when the visitor picks it, remembered in localStorage. */
function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('dafyn-theme', next ? 'dark' : 'light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0e0e0e' : '#ffffff');
  };
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button type="button" className="theme-btn" aria-label={label} title={label} onClick={toggle}>
      {dark ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 markerspoint · Dafyn · Developed by <Link to="https://markiandelacruz.com" className="credit">Mark Ian Dela Cruz</Link></span>
      <span className="links">
        <Link to="/icons">Icons</Link>
        <Link to="/docs">Docs</Link>
        <Link to="/docs/license">License</Link>
        <Link to="https://github.com/markerspoint/Dafyn/blob/main/CONTRIBUTING.md">Contribute</Link>
      </span>
    </footer>
  );
}

/** Install tabs: pnpm, yarn, npm, bun, deno. The choice is shared across the site. */
export function Install({ className = '' }) {
  const [manager, setManager] = useManager();
  const copy = useCopy();
  const line = MANAGERS.find(([name]) => name === manager)[1];
  return (
    <div className={`pm ${className}`}>
      <div className="pm-tabs" role="tablist" aria-label="Package manager">
        {MANAGERS.map(([name]) => (
          <button key={name} className="pm-tab" type="button" role="tab" aria-selected={name === manager} onClick={() => setManager(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="pm-line">
        <code>{line}</code>
        <button className="copy" type="button" aria-label="Copy the install command" onClick={() => copy(line, 'Install command copied')}>
          <CopyIcon />
        </button>
      </div>
    </div>
  );
}

/** The hero's install line: one pill with the package manager, the command and a copy button. */
export function InstallPill() {
  const [manager, setManager] = useManager();
  const copy = useCopy();
  const line = MANAGERS.find(([name]) => name === manager)[1];
  return (
    <div className="install-pill">
      <PmMenu value={manager} onChange={setManager} />
      <code>{line.slice(manager.length + 1)}</code>
      <button className="copy" type="button" aria-label="Copy the install command" onClick={() => copy(line, 'Install command copied')}>
        <CopyIcon />
      </button>
    </div>
  );
}

/** The package manager picker in the install pill: the site's own menu, not the browser's select. */
function PmMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const names = MANAGERS.map(([name]) => name);
  const root = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, names.indexOf(value)));
    const close = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    requestAnimationFrame(() => list.current?.focus());
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const choose = (name) => {
    onChange(name);
    setOpen(false);
    root.current?.querySelector('button')?.focus();
  };
  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') setActive((a) => (a + 1) % names.length);
    else if (event.key === 'ArrowUp') setActive((a) => (a - 1 + names.length) % names.length);
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(names.length - 1);
    else if (event.key === 'Enter' || event.key === ' ') choose(names[active]);
    else if (event.key === 'Escape' || event.key === 'Tab') setOpen(false);
    else return;
    event.preventDefault();
  };

  return (
    <div className="install-pm" ref={root}>
      <button type="button" className="pm-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={`Package manager: ${value}`} onClick={() => setOpen((o) => !o)}>
        {value}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m8 10 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="fw-list pm-list" role="listbox" tabIndex={-1} ref={list} aria-label="Package manager" aria-activedescendant={`pm-${names[active]}`} onKeyDown={onKeyDown}>
          {MANAGERS.map(([name, command], index) => (
            <li
              key={name}
              id={`pm-${name}`}
              role="option"
              aria-selected={name === value}
              className={index === active ? 'is-active' : undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(name)}
            >
              <span>
                {name}
                <small>{command}</small>
              </span>
              {name === value && (
                <svg className="fw-check" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 12.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Code({ children, wrap = false }) {
  const copy = useCopy();
  const text = String(children).trim();
  // The button sits outside the <pre>, so it stays put when long lines scroll sideways.
  return (
    <div className="code-box">
      <pre className={wrap ? 'code is-wrapped' : 'code'}>
        <code>{wrap ? text : highlight(text).map(([k, t], i) => (k ? <span key={i} className={`t-${k}`}>{t}</span> : t))}</code>
      </pre>
      <button className="copy code-copy" type="button" aria-label="Copy the code" onClick={() => copy(text, 'Code copied')}>
        <CopyIcon />
      </button>
    </div>
  );
}

/** Small marks for each framework, drawn for this site. */
export function FrameworkLogo({ id, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true };
  switch (id) {
    case 'react':
      return (
        <svg {...common}>
          <g fill="none" stroke="#2fb7e8" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </g>
          <circle cx="12" cy="12" r="2" fill="#2fb7e8" />
        </svg>
      );
    case 'vue':
      return (
        <svg {...common}>
          <path d="M2 4h4l6 10 6-10h4L12 21z" fill="#41b883" />
          <path d="M6.5 4h3L12 8.3 14.5 4h3L12 13.5z" fill="#35495e" />
        </svg>
      );
    case 'svelte':
      return (
        <svg {...common}>
          <path
            d="M16.8 4.6c-2-1.3-4.6-.8-5.9 1.1L7.6 10.4a3.7 3.7 0 0 0 .6 4.9 3.9 3.9 0 0 0-.4 3c.5 2.3 3.2 3.4 5.2 2.1l3.3-4.7a3.7 3.7 0 0 0-.6-4.9c.3-.9.4-2 .1-3-.3-1.2-1.1-2.2-2.2-2.8Z"
            fill="#ff3e00"
          />
          <path d="M14.6 8.2 10.2 14.6M13.8 9.4 9.6 15.4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'angular':
      return (
        <svg {...common}>
          <path d="M12 2 3 5.3l1.4 11.8L12 21.5l7.6-4.4L21 5.3z" fill="#dd0031" />
          <path d="M12 5.5 7.6 16h1.7l.9-2.3h3.6l.9 2.3h1.7zm-1.2 6.8L12 9.4l1.2 2.9z" fill="#fff" />
        </svg>
      );
    case 'web':
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#7c5ce6" />
          <path d="M9.5 8.5 6 12l3.5 3.5M14.5 8.5 18 12l-3.5 3.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'android':
      return (
        <svg {...common}>
          <path d="M3 18a9 9 0 0 1 18 0z" fill="#3ddc84" />
          <path d="m6.5 9.5-2-3M17.5 9.5l2-3" stroke="#3ddc84" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8.5" cy="14" r="1.1" fill="#fff" />
          <circle cx="15.5" cy="14" r="1.1" fill="#fff" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#ff8a3d" />
          <path d="M7 16c2-6 8-6 10-8M7 16l2.5-.3M7 16l.3-2.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

/** The framework picker: a real menu with each framework's mark, keyboard included. */
export function FrameworkPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ids = Object.keys(FRAMEWORKS);
  const root = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, ids.indexOf(value)));
    const close = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    requestAnimationFrame(() => list.current?.focus());
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const choose = (id) => {
    onChange(id);
    setOpen(false);
    root.current?.querySelector('button')?.focus();
  };
  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') setActive((a) => (a + 1) % ids.length);
    else if (event.key === 'ArrowUp') setActive((a) => (a - 1 + ids.length) % ids.length);
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(ids.length - 1);
    else if (event.key === 'Enter' || event.key === ' ') choose(ids[active]);
    else if (event.key === 'Escape' || event.key === 'Tab') setOpen(false);
    else return;
    event.preventDefault();
  };

  return (
    <div className="fw-picker" ref={root}>
      <button type="button" className="fw-button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <FrameworkLogo id={value} />
        <span>{FRAMEWORKS[value].label}</span>
        <svg className="fw-caret" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m8 10 4-4 4 4M8 14l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          className="fw-list"
          role="listbox"
          tabIndex={-1}
          ref={list}
          aria-label="Framework"
          aria-activedescendant={`fw-${ids[active]}`}
          onKeyDown={onKeyDown}
        >
          {ids.map((id, index) => (
            <li
              key={id}
              id={`fw-${id}`}
              role="option"
              aria-selected={id === value}
              className={index === active ? 'is-active' : undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(id)}
            >
              <FrameworkLogo id={id} />
              <span>{FRAMEWORKS[id].label}</span>
              {id === value && (
                <svg className="fw-check" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 12.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
