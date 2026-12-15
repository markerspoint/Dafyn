import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Footer, FrameworkLogo, Header, InstallPill } from '../components/ui.jsx';
import { Glyph, Link, NamedGlyph, navigate, shorten, useIcons } from '../lib.jsx';
import { searchIcons } from '../search.js';

// Remotion only loads on this page, after it shows.
const HeroReel = lazy(() => import('../components/HeroReel.jsx'));

// One narrow column: a short reel of the icons (Remotion), a few short lines, the same icons in every style,
// what you get, the code, questions and the license.

const SAMPLER = [
  'heart', 'bell', 'camera', 'home', 'rocket', 'checkbox', 'chat-dots', 'umbrella', 'key', 'gift',
  'music', 'folder', 'upload', 'clock', 'feather', 'cart', 'star', 'mail', 'leaf', 'download',
  'coffee', 'headphones', 'globe', 'send', 'trophy', 'moon', 'calendar', 'glasses', 'door', 'bone',
  'eye', 'briefcase', 'lock', 'bookmark', 'package', 'bug', 'sailboat', 'palette', 'robot', 'droplet',
];
const STYLE_NAMES = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'];

const LICENSE_YES = [
  'Use the icons anywhere, personal or commercial, for free.',
  'Change them, fork them and share them.',
  'Ship them inside the products you build, client work included.',
];
const LICENSE_NO = [
  'Remove the copyright and license notice from copies.',
  'Call your changed copy or fork "Dafyn".',
  'Suggest the Dafyn project made or endorses your work.',
];

const CODE = [
  ['Install', 'pnpm add dafyn'],
  ['React', '<RocketIcon variant="solid" />'],
  ['Android', 'R.drawable.dafyn_rocket_solid'],
  ['Flutter', 'DafynIcon(DafynIcons.rocket)'],
];

const FAQ = [
  ['Which styles are there?', 'Line, solid, two-tone, colour and tonal. Every icon has all five, drawn from one source, so they always match.'],
  ['Where does it work?', 'React, Vue, Svelte, Angular and plain HTML from one npm package, plain SVG files, Android vector drawables and a Flutter package.'],
  ['How do I change the colour?', 'Line, solid, two-tone and tonal take the text colour, like text does. Set a second colour for details with --dafyn-secondary. The colour style keeps its own hues.'],
  ['Are they accessible?', 'Icons are hidden from screen readers by default. Give an icon that stands alone a title and it is announced by that name.'],
  ['Can I request an icon?', 'Yes. Open an issue on GitHub and say what you need it for.'],
];

// Icons near the cursor lift and grow, falling off with distance: moving across the grid sends a
// wave through it. Mouse only, and not with reduced motion.
function useHoverWave() {
  const ref = useRef(null);
  useEffect(() => {
    const grid = ref.current;
    if (!grid || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const RADIUS = 96;
    let icons = [];
    let frame = 0;
    let pointer = null;
    const measure = () => {
      icons = [...grid.querySelectorAll('.sampler-icons svg')].map((el) => {
        const r = el.getBoundingClientRect();
        return { el, x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };
    const draw = () => {
      frame = 0;
      for (const icon of icons) {
        const d = pointer ? Math.hypot(icon.x - pointer.x, icon.y - pointer.y) : RADIUS;
        const k = Math.max(0, 1 - d / RADIUS) ** 2;
        icon.el.style.transform = k ? `translateY(${(-6 * k).toFixed(2)}px) scale(${(1 + 0.55 * k).toFixed(3)})` : '';
      }
    };
    const move = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      frame ||= requestAnimationFrame(draw);
    };
    const leave = () => {
      pointer = null;
      frame ||= requestAnimationFrame(draw);
    };
    grid.addEventListener('pointerenter', measure);
    window.addEventListener('scroll', measure, { passive: true });
    grid.addEventListener('pointermove', move);
    grid.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      grid.removeEventListener('pointerenter', measure);
      window.removeEventListener('scroll', measure);
      grid.removeEventListener('pointermove', move);
      grid.removeEventListener('pointerleave', leave);
    };
  }, []);
  return ref;
}

export default function Landing() {
  const data = useIcons();
  const wave = useHoverWave();
  const total = data ? data.icons.length.toLocaleString() : '…';
  const [query, setQuery] = useState('');
  const results = useMemo(() => (data ? searchIcons(data.icons, query).slice(0, 24) : []), [data, query]);
  const sampler = data ? SAMPLER.filter((n) => data.byName.has(n)) : [];

  return (
    <>
      <div className="wrap">
        <Header />
      </div>
      <main id="main" className="col">
        <section className="intro" aria-label="Dafyn">
          <Suspense fallback={<div className="reel" />}>
            <HeroReel data={data} />
          </Suspense>
          <p>
            <strong>Icons that feel drawn by hand.</strong> <span className="muted">{total} rounded SVG icons on one 24px grid, each in five styles.</span>
          </p>
          <p>
            <strong>Works where you work.</strong> <span className="muted">React, Vue, Svelte, Angular, plain HTML, Android and Flutter, from one drawing.</span>{' '}
            <Link to="/docs">Read the docs</Link>.
          </p>
          <div className="actions">
            <Link className="pill pill-ink pill-lg" to="/icons">
              Browse icons <span className="pill-count">{total}</span>
            </Link>
            <Link className="pill pill-soft pill-lg" to="/docs">Read the docs <span aria-hidden="true">→</span></Link>
          </div>
          <InstallPill />
        </section>

        <section className="panel sampler" aria-labelledby="sampler-title">
          <div className="panel-head">
            <div>
              <h2 id="sampler-title">Five styles, one drawing.</h2>
              <p className="muted">The same {sampler.length} icons in every style.</p>
            </div>
            <Link className="pill pill-ink" to="/docs/styles">Compare styles</Link>
          </div>
          <div className="sampler-grid" ref={wave}>
            {STYLE_NAMES.map((label, s) => (
              <figure key={label} className="panel-card">
                <div className="sampler-icons">
                  {sampler.map((name) => (
                    <NamedGlyph key={name} data={data} name={name} style={s} size={20} />
                  ))}
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="box-title">
          <h2 id="box-title" className="label">In the box</h2>
          <div className="bento">
            <article className="tile tile-wide">
              <form
                className="search"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate(`/icons?q=${encodeURIComponent(query)}`);
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m15.5 15.5 4.5 4.5" />
                  </g>
                </svg>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} maxLength={80} placeholder={`Try “truck”, “calendar” or “coffee”`} aria-label="Search icons" />
              </form>
              <div className="mini-grid" aria-live="polite">
                {results.map((icon) => (
                  <Link key={icon.n} to={`/icons?${query ? `q=${encodeURIComponent(query)}&` : ''}icon=${icon.n}`} className="mini" title={icon.n} aria-label={`Open ${icon.n}`}>
                    <Glyph icon={icon} size={22} />
                  </Link>
                ))}
                {data && results.length === 0 && (
                  <p className="mini-empty">
                    <strong>No icons match “{shorten(query)}”.</strong> <span className="muted">Try a simpler word, like “clock”.</span>
                  </p>
                )}
              </div>
              <h3>{total} icons</h3>
              <p className="muted">Interface, objects, people, nature, travel and more, in {data ? data.categories.length : 40} categories.</p>
            </article>

            <article className="tile">
              <div className="tile-art">
                {[0, 1, 2, 3, 4].map((s) => (
                  <NamedGlyph key={s} data={data} name="bell" style={s} size={34} />
                ))}
              </div>
              <h3>Five styles</h3>
              <p className="muted">Line, solid, two-tone, colour and tonal, from one drawing.</p>
            </article>

            <article className="tile">
              <div className="tile-art">
                {['sailboat', 'briefcase', 'calendar'].map((name) => (
                  <NamedGlyph key={name} data={data} name={name} style={3} size={40} />
                ))}
              </div>
              <h3>Colour with depth</h3>
              <p className="muted">Each icon in its own hue, front pieces strong over a light base.</p>
            </article>

            <article className="tile">
              <div className="tile-art">
                {['react', 'vue', 'svelte', 'angular', 'android'].map((id) => (
                  <span key={id} className="tile-logo"><FrameworkLogo id={id} size={22} /></span>
                ))}
              </div>
              <h3>Web and mobile</h3>
              <p className="muted">One npm package for the web, vector drawables for Android and a Flutter package.</p>
            </article>

            <article className="tile">
              <div className="tile-art">
                <code className="tile-code">aria-hidden</code>
                <code className="tile-code">title="Home"</code>
              </div>
              <h3>Kind to screen readers</h3>
              <p className="muted">Quiet by default. Give a standalone icon a title and it is read by name.</p>
            </article>
          </div>
        </section>

        <section className="tile code-card" aria-labelledby="code-title">
          <dl className="code-rows">
            {CODE.map(([label, code]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><code>{code}</code></dd>
              </div>
            ))}
          </dl>
          <h3 id="code-title">Made to drop in</h3>
          <p className="muted">Tree-shaken components for each framework, plain SVG files for everything else.</p>
        </section>

        <section aria-labelledby="faq-title">
          <h2 id="faq-title" className="label">Questions</h2>
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p className="muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="license-title">
          <div className="panel-head">
            <div>
              <h2 id="license-title">Free and open source.</h2>
              <p className="muted">The MIT License, in short.</p>
            </div>
            <Link className="pill pill-ink" to="/docs/license">Read the license</Link>
          </div>
          <div className="license-cols">
            <div className="panel-card">
              <h3>You may</h3>
              <ul className="license-list is-yes">
                {LICENSE_YES.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="panel-card">
              <h3>You may not</h3>
              <ul className="license-list is-no">
                {LICENSE_NO.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <div className="wrap">
        <Footer />
      </div>
    </>
  );
}
