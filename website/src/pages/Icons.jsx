import { Children, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Code, Footer, Header } from '../components/ui.jsx';
import { Glyph, MOD_KEY, shorten, useCopy, useIcons } from '../lib.jsx';
import { searchIcons } from '../search.js';

const STYLES = ['line', 'solid', 'duo', 'color', 'tonal'];
const STYLE_NAMES = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'];
const label = (id) => id.replace('-', ' & ').replace(/^./, (c) => c.toUpperCase());

/** A standalone SVG file's markup for an icon, in the picked colour if there is one. */
const standalone = (icon, style, color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${icon.s[style].split('MASK').join(`dafyn-${icon.n}`).split('currentColor').join(color || 'currentColor')}</svg>`;
const jsx = (icon, style, color) =>
  `import { ${icon.k} } from 'dafyn';\n\n<${icon.k}${style ? ` variant="${STYLES[style]}"` : ''}${color && STYLES[style] !== 'color' ? ` color="${color}"` : ''} />`;
const HEX = /^#[0-9a-f]{6}$/;

export default function Icons() {
  const data = useIcons();
  const params = new URLSearchParams(location.search);
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState(params.get('cat') ?? 'all');
  const [style, setStyle] = useState(Math.max(0, STYLES.indexOf(params.get('style') ?? 'line')));
  const [color, setColor] = useState(HEX.test('#' + params.get('color')) ? '#' + params.get('color') : '');
  const [current, setCurrent] = useState(null);
  const [detailStyle, setDetailStyle] = useState(0);
  const dialog = useRef(null);
  const wantedIcon = useRef(params.get('icon'));
  const input = useRef(null);
  const copy = useCopy();

  // Keep the address in step, so a search can be shared.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set('q', query);
    if (category !== 'all') next.set('cat', category);
    if (style) next.set('style', STYLES[style]);
    if (color) next.set('color', color.slice(1));
    const search = next.toString();
    history.replaceState(null, '', `/icons${search ? `?${search}` : ''}`);
  }, [query, category, style, color]);

  useEffect(() => {
    const onKey = (event) => {
      const modK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (dialog.current?.open) return;
      if (modK || (event.key === '/' && document.activeElement !== input.current)) {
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

  // /icons?icon=rocket opens that icon straight away (the home page search links here).
  useEffect(() => {
    const icon = data && wantedIcon.current && data.icons.find((i) => i.n === wantedIcon.current);
    if (icon) {
      wantedIcon.current = null;
      open(icon);
    }
  }, [data]);

  // Colour only changes a CSS variable: keep the big grid out of the re-render while dragging the picker.
  const grid = useMemo(() => (
    <div className="grid">
      {shown.map((icon) => (
        <button key={icon.n} className="cell" type="button" title={icon.n} onClick={() => open(icon)}>
          <Glyph icon={icon} style={style} size={26} />
          <span>{icon.n}</span>
        </button>
      ))}
    </div>
  ), [shown, style]);

  return (
    <div className="wrap" style={color ? { '--icon': color } : undefined}>
      <Header current="icons" />
      <main>
        <div className="icons-head">
          <div>
            <h1 className="page-title">Icons</h1>
            <p className="muted small">
              {data ? `${shown.length.toLocaleString()} ${shown.length === 1 ? 'icon' : 'icons'} · ${STYLE_NAMES[style].toLowerCase()}` : 'Loading…'}
            </p>
          </div>
          <div className="icons-tools">
            <div className="segmented" role="radiogroup" aria-label="Style">
              {STYLE_NAMES.map((name, i) => (
                <button key={name} type="button" role="radio" aria-checked={style === i} onClick={() => setStyle(i)}>
                  {name}
                </button>
              ))}
            </div>
            <ColorPicker color={color} onChange={setColor} />
          </div>
        </div>

        <div className="search sticky">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </g>
          </svg>
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            maxLength={80}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && shown[0]) {
                e.preventDefault();
                open(shown[0]);
              }
            }}
            placeholder={`Search ${data ? data.icons.length.toLocaleString() : ''} icons`} aria-label="Search icons" />
          <kbd>{MOD_KEY}</kbd>
        </div>

        <ScrollRow selected={category}>
          <button className="chip" type="button" role="tab" aria-selected={category === 'all'} onClick={() => setCategory('all')}>
            All<span>{data?.icons.length}</span>
          </button>
          {data?.categories.map((c) => (
            <button key={c.id} className="chip" type="button" role="tab" aria-selected={category === c.id} onClick={() => setCategory(c.id)}>
              {label(c.id)}
              <span>{c.count}</span>
            </button>
          ))}
        </ScrollRow>

        {grid}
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
            <p className="empty-title">No icons match “{shorten(query)}”</p>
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
              <button className="pill pill-ink" type="button" onClick={() => copy(standalone(current, detailStyle, color), 'SVG copied')}>Copy SVG</button>
              <button className="pill pill-soft" type="button" onClick={() => copy(jsx(current, detailStyle, color), 'React code copied')}>Copy React</button>
              <a
                className="pill pill-soft"
                href={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(current, detailStyle, color))}
                download={`${current.n}${detailStyle ? `-${STYLES[detailStyle]}` : ''}.svg`}
              >
                Download
              </a>
            </div>
            <Code>{jsx(current, detailStyle, color)}</Code>
          </div>
        )}
      </dialog>
    </div>
  );
}

/** A sideways-scrolling chip row: arrows and edge fades show when there is more, the mouse wheel scrolls it. */
function ScrollRow({ children, selected }) {
  const row = useRef(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const el = row.current;
    const update = () =>
      setEdges({ start: el.scrollLeft > 4, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || el.scrollWidth <= el.clientWidth) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      el.removeEventListener('wheel', onWheel);
      resize.disconnect();
    };
    // Re-measure only when the chips change: reading scrollWidth on every render forced a full-page reflow per colour tick.
  }, [Children.count(children[1])]);

  // Keep the picked chip in view, e.g. after opening /icons?cat=weather.
  useEffect(() => {
    row.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [selected]);

  const page = (direction) => {
    const el = row.current;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <div className={`chip-row${edges.start ? ' has-start' : ''}${edges.end ? ' has-end' : ''}`}>
      <button type="button" className="chip-arrow is-prev" aria-label="Scroll categories left" tabIndex={-1} onClick={() => page(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="chips" role="tablist" aria-label="Categories" ref={row}>
        {children}
      </div>
      <button type="button" className="chip-arrow is-next" aria-label="Scroll categories right" tabIndex={-1} onClick={() => page(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}

/* The hues of the colour style (PALETTE in tools/dafyn.py, Tailwind 500). */
const PRESETS = [
  ['Red', '#ef4444'], ['Orange', '#f97316'], ['Amber', '#f59e0b'], ['Green', '#22c55e'], ['Teal', '#14b8a6'],
  ['Sky', '#0ea5e9'], ['Blue', '#3b82f6'], ['Violet', '#8b5cf6'], ['Pink', '#ec4899'], ['Grey', '#6b7280'],
];

/** The icon colour: a button that opens a panel of the palette's hues, a custom colour and a hex field. '' is the text colour. */
function ColorPicker({ color, onChange }) {
  const [open, setOpen] = useState(false);
  const [hex, setHex] = useState(color.slice(1));
  const [pos, setPos] = useState(null);
  const button = useRef(null);
  const panel = useRef(null);
  const dot = useRef(null);
  const name = useRef(null);
  const picker = useRef(null);
  const frame = useRef(0);

  // While the custom picker is dragged, paint straight to the page once a frame: a React update per tick
  // (plus restyling ~2,000 icons) made it lag. State and the address catch up on release, the native 'change'.
  const preview = (value) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      button.current?.closest('.wrap')?.style.setProperty('--icon', value);
      dot.current.style.background = value;
      name.current.textContent = value.toUpperCase();
    });
  };
  useEffect(() => {
    const el = picker.current;
    if (!el) return;
    const commit = () => {
      cancelAnimationFrame(frame.current);
      onChange(el.value);
    };
    el.addEventListener('change', commit);
    return () => el.removeEventListener('change', commit);
  }, [open, onChange]);

  useEffect(() => setHex(color.slice(1)), [color]);

  // Keep the panel under the button and inside the window, also while the page scrolls.
  const place = () => {
    if (!button.current || !panel.current) return;
    const b = button.current.getBoundingClientRect();
    const width = panel.current.offsetWidth;
    setPos({ top: b.bottom + 8, left: Math.max(12, Math.min(b.right - width, innerWidth - width - 12)) });
  };
  useLayoutEffect(() => {
    if (open) place();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onDown = (e) => !panel.current?.contains(e.target) && !button.current?.contains(e.target) && close();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      close();
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      removeEventListener('scroll', place);
      removeEventListener('resize', place);
    };
  }, [open]);

  const typeHex = (value) => {
    const clean = value.replace(/[^0-9a-f]/gi, '').slice(0, 6).toLowerCase();
    setHex(clean);
    if (clean.length === 6) onChange('#' + clean);
  };
  const custom = color && !PRESETS.some(([, value]) => value === color);

  return (
    <>
      <button ref={button} className="pill pill-soft color-button" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span ref={dot} className="dot" style={{ background: color || 'var(--ink)' }} aria-hidden="true" />
        <span ref={name}>{color ? color.toUpperCase() : 'Colour'}</span>
      </button>
      {open && (
        <div ref={panel} className="color-panel" role="dialog" aria-label="Icon colour" style={pos ? { top: pos.top, left: pos.left } : { visibility: 'hidden' }}>
          <div className="color-swatches">
            <button type="button" className="color-swatch is-default" style={{ '--c': 'var(--ink)' }} aria-label="Default (text colour)" aria-pressed={!color} title="Default" onClick={() => onChange('')} />
            {PRESETS.map(([name, value]) => (
              <button key={value} type="button" className="color-swatch" style={{ '--c': value }} aria-label={name} aria-pressed={color === value} title={name} onClick={() => onChange(value)} />
            ))}
            <label className="color-swatch is-custom" title="Custom colour" data-on={custom || undefined}>
              <input ref={picker} key={color} type="color" defaultValue={color || '#0b0b0b'} onInput={(e) => preview(e.target.value)} aria-label="Custom colour" />
            </label>
          </div>
          <label className="color-hex">
            <span aria-hidden="true">#</span>
            <input value={hex} onChange={(e) => typeHex(e.target.value)} placeholder="text colour" spellCheck="false" autoComplete="off" maxLength={7} aria-label="Hex colour" />
          </label>
        </div>
      )}
    </>
  );
}
