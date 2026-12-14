import { useEffect, useMemo, useRef, useState } from 'react';
import { Code, Footer, Header } from '../components/ui.jsx';
import { Glyph, useCopy, useIcons } from '../lib.jsx';
import { searchIcons } from '../search.js';

const STYLES = ['line', 'solid', 'duo'];
const STYLE_NAMES = ['Line', 'Solid', 'Two-tone'];
const label = (id) => id.replace('-', ' & ').replace(/^./, (c) => c.toUpperCase());

/** A standalone SVG file's markup for an icon. */
const standalone = (icon, style) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${icon.s[style].split('MASK').join(`dafyn-${icon.n}`)}</svg>`;
const jsx = (icon, style) => `import { ${icon.k} } from 'dafyn';\n\n<${icon.k}${style ? ` variant="${STYLES[style]}"` : ''} />`;

export default function Icons() {
  const data = useIcons();
  const params = new URLSearchParams(location.search);
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState(params.get('cat') ?? 'all');
  const [style, setStyle] = useState(Math.max(0, STYLES.indexOf(params.get('style') ?? 'line')));
  const [current, setCurrent] = useState(null);
  const [detailStyle, setDetailStyle] = useState(0);
  const dialog = useRef(null);
  const input = useRef(null);
  const copy = useCopy();

  // Keep the address in step, so a search can be shared.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set('q', query);
    if (category !== 'all') next.set('cat', category);
    if (style) next.set('style', STYLES[style]);
    const search = next.toString();
    history.replaceState(null, '', `/icons${search ? `?${search}` : ''}`);
  }, [query, category, style]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === '/' && document.activeElement !== input.current && !dialog.current?.open) {
        event.preventDefault();
        input.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const shown = useMemo(() => {
    if (!data) return [];
    const pool = category === 'all' ? data.icons : data.icons.filter((icon) => icon.c === category);
    return searchIcons(pool, query);
  }, [data, query, category]);

  const open = (icon) => {
    setCurrent(icon);
    setDetailStyle(style);
    dialog.current?.showModal();
  };

  return (
    <div className="wrap">
      <Header current="icons" />
      <main>
        <div className="icons-head">
          <div>
            <h1 className="page-title">Icons</h1>
            <p className="muted small">
              {data ? `${shown.length.toLocaleString()} ${shown.length === 1 ? 'icon' : 'icons'} · ${STYLE_NAMES[style].toLowerCase()}` : 'Loading…'}
            </p>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Style">
            {STYLE_NAMES.map((name, i) => (
              <button key={name} type="button" role="radio" aria-checked={style === i} onClick={() => setStyle(i)}>
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="search sticky">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </g>
          </svg>
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${data ? data.icons.length.toLocaleString() : ''} icons`} aria-label="Search icons" />
          <kbd>/</kbd>
        </div>

        <div className="chips" role="tablist" aria-label="Categories">
          <button className="chip" type="button" role="tab" aria-selected={category === 'all'} onClick={() => setCategory('all')}>
            All<span>{data?.icons.length}</span>
          </button>
          {data?.categories.map((c) => (
            <button key={c.id} className="chip" type="button" role="tab" aria-selected={category === c.id} onClick={() => setCategory(c.id)}>
              {label(c.id)}
              <span>{c.count}</span>
            </button>
          ))}
        </div>

        <div className="grid">
          {shown.map((icon) => (
            <button key={icon.n} className="cell" type="button" title={icon.n} onClick={() => open(icon)}>
              <Glyph icon={icon} style={style} size={26} />
              <span>{icon.n}</span>
            </button>
          ))}
        </div>
        {data && shown.length === 0 && (
          <div className="empty">
            <span className="empty-tile" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m15.5 15.5 4.5 4.5" />
                </g>
              </svg>
            </span>
            <p className="empty-title">No icons match “{query}”</p>
            <p className="muted">Try a simpler word, like “clock” or “truck”.</p>
            <button className="pill pill-soft" type="button" onClick={() => { setQuery(''); setCategory('all'); }}>
              Clear search
            </button>
          </div>
        )}
      </main>
      <Footer />

      <dialog className="sheet" ref={dialog} aria-labelledby="detail-name" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {current && (
          <div className="sheet-inner">
            <div className="sheet-head">
              <div>
                <p className="eyebrow">{label(current.c)}</p>
                <h2 id="detail-name">{current.n}</h2>
              </div>
              <button className="copy" type="button" aria-label="Close" onClick={() => dialog.current.close()}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="previews">
              {STYLE_NAMES.map((name, s) => (
                <button key={name} className="preview" type="button" aria-pressed={s === detailStyle} onClick={() => setDetailStyle(s)}>
                  <Glyph icon={current} style={s} size={48} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <div className="sheet-actions">
              <button className="pill pill-ink" type="button" onClick={() => copy(standalone(current, detailStyle), 'SVG copied')}>Copy SVG</button>
              <button className="pill pill-soft" type="button" onClick={() => copy(jsx(current, detailStyle), 'React code copied')}>Copy React</button>
              <a
                className="pill pill-soft"
                href={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(current, detailStyle))}
                download={`${current.n}${detailStyle ? `-${STYLES[detailStyle]}` : ''}.svg`}
              >
                Download
              </a>
            </div>
            <Code>{jsx(current, detailStyle)}</Code>
          </div>
        )}
      </dialog>
    </div>
  );
}
