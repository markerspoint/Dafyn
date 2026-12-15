import { useMemo, useState } from 'react';
import { Code, Footer, FrameworkLogo, Header, InstallPill } from '../components/ui.jsx';
import { FRAMEWORKS, Glyph, Link, NamedGlyph, navigate, shorten, useFramework, useIcons } from '../lib.jsx';
import { searchIcons } from '../search.js';

const STYLE_NAMES = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'];
const SPECIMENS = ['hard-hat', 'rocket', 'coffee', 'bell', 'camera', 'leaf', 'piggy-bank', 'gift'];

const SNIPPETS = {
  react: `import { RocketIcon } from 'dafyn';\n\n<RocketIcon variant="solid" size={32} />`,
  vue: `<script setup>\nimport { RocketIcon } from 'dafyn/vue';\n</script>\n\n<RocketIcon variant="solid" :size="32" />`,
  svelte: `<script>\n  import { RocketIcon } from 'dafyn/svelte';\n</script>\n\n<RocketIcon variant="solid" size={32} />`,
  angular: `import 'dafyn/web/rocket';\n\n// schemas: [CUSTOM_ELEMENTS_SCHEMA]\n<dafyn-icon name="rocket" variant="solid" size="32"></dafyn-icon>`,
  web: `<script type="module" src="https://esm.sh/dafyn/web/rocket"></script>\n\n<dafyn-icon name="rocket" variant="solid" size="32"></dafyn-icon>`,
  svg: `<img src="/node_modules/dafyn/svg/solid/rocket.svg" width="32" height="32" alt="">`,
  android: `// Jetpack Compose
Icon(
    painter = painterResource(R.drawable.dafyn_rocket_solid),
    contentDescription = null,
    modifier = Modifier.size(32.dp),
)`,
};

const STYLE_SAMPLES = ['home', 'search', 'bell', 'heart', 'user', 'calendar', 'camera', 'folder', 'chat', 'star', 'lock', 'gear'];
const STYLE_USES = [
  'The default. Pages, buttons and lists.',
  'The selected state, like the tab you are on.',
  'A softer body for menus, tiles and empty states.',
  'Full colour, each icon in its own hue: feature lists, tiles and onboarding.',
  'Soft and in one colour: the shape light, its details full. Tiles, cards and empty states.',
];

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

// Every section after the hero: a soft panel with a title, a line under it and one action, holding white cards.
function Panel({ id, title, sub, action, children }) {
  return (
    <section className="wrap band reveal" aria-labelledby={`${id}-title`}>
      <div className="panel">
        <div className="panel-head">
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className="muted">{sub}</p>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Landing() {
  const data = useIcons();
  const total = data ? data.icons.length.toLocaleString() : '…';
  const [specimen, setSpecimen] = useState('hard-hat');
  const [style, setStyle] = useState(1);
  const [size, setSize] = useState(160);
  const [query, setQuery] = useState('');
  const [fw, setFw] = useFramework();

  const results = useMemo(() => (data ? searchIcons(data.icons, query).slice(0, 30) : []), [data, query]);

  return (
    <>
      <div className="wrap">
        <Header />
      </div>
      <main id="main">
        {/* Hero: the pitch on the left, an icon you can play with on the right */}
        <section className="wrap hero2">
          <div className="hero2-text">
            <p className="badge">
              <span className="badge-new">New</span>
              {total} icons, each in 5 styles
            </p>
            <h1>
              Icons that feel <em>drawn by hand.</em>
            </h1>
            <p className="hero-sub">
              Rounded SVG icons on one 24px grid, in five styles. Free to use in React, Vue, Svelte, Angular, plain
              HTML, Android and Flutter.
            </p>
            <div className="actions">
              <Link className="pill pill-ink pill-lg" to="/icons">
                Browse icons <span aria-hidden="true">→</span>
              </Link>
              <Link className="pill pill-soft pill-lg" to="/docs">Read the docs</Link>
            </div>
            <InstallPill />
          </div>

          <div className="specimen" aria-label="Try an icon">
            <div className="specimen-stage">
              <span className="specimen-size">{size}px</span>
              <NamedGlyph data={data} name={specimen} style={style} size={size} className="specimen-icon" />
              <span className="specimen-name">{specimen}</span>
            </div>
            <div className="specimen-controls">
              <div className="segmented" role="radiogroup" aria-label="Style">
                {STYLE_NAMES.map((label, i) => (
                  <button key={label} type="button" role="radio" aria-checked={style === i} onClick={() => setStyle(i)}>
                    {label}
                  </button>
                ))}
              </div>
              <label className="size-range">
                <span className="sr-only">Size</span>
                <input type="range" min="24" max="200" step="4" value={size} onChange={(e) => setSize(Number(e.target.value))} />
              </label>
            </div>
            <div className="specimen-picks" role="group" aria-label="Pick an icon">
              {SPECIMENS.map((name) => (
                <button key={name} type="button" aria-pressed={name === specimen} aria-label={name} onClick={() => setSpecimen(name)}>
                  <NamedGlyph data={data} name={name} style={style} size={22} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <Panel
          id="find"
          title="Find an icon."
          sub={`Search ${total} icons by name or tag.`}
          action={<Link className="pill pill-ink" to={query ? `/icons?q=${encodeURIComponent(query)}` : '/icons'}>Open the browser</Link>}
        >
          <div className="panel-card">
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
                  <Glyph icon={icon} size={24} />
                </Link>
              ))}
              {data && results.length === 0 && (
                <div className="mini-empty">
                  <p>
                    <strong>No icons match “{shorten(query)}”.</strong> <span className="muted">Try a simpler word, like “clock” or “truck”.</span>
                  </p>
                  <button className="pill pill-soft" type="button" onClick={() => setQuery('')}>Clear search</button>
                </div>
              )}
            </div>
          </div>
        </Panel>

        <Panel
          id="styles"
          title="Five styles, one drawing."
          sub="Every icon in every style, so they always match."
          action={<Link className="pill pill-ink" to="/docs/styles">Compare styles</Link>}
        >
          <div className="styles3">
            {STYLE_NAMES.map((label, s) => (
              <article key={label} className="panel-card style-card" style={{ '--i': s }}>
                <div className="style-icons">
                  {STYLE_SAMPLES.map((name) => (
                    <NamedGlyph key={name} data={data} name={name} style={s} size={24} />
                  ))}
                </div>
                <h3>{label}</h3>
                <p className="muted">{STYLE_USES[s]}</p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel
          id="fw"
          title="Works where you work."
          sub="React, Vue, Svelte, Angular, plain HTML, Android and Flutter."
          action={<Link className="pill pill-ink" to={`/docs/${fw}/getting-started`}>{FRAMEWORKS[fw].label} guide</Link>}
        >
          <div className="panel-card">
            <div className="fw-tabs" role="tablist" aria-label="Framework">
              {Object.entries(FRAMEWORKS).map(([id, f]) => (
                <button key={id} type="button" role="tab" aria-selected={fw === id} onClick={() => setFw(id)}>
                  <FrameworkLogo id={id} />
                  {f.label}
                </button>
              ))}
            </div>
            <Code>{SNIPPETS[fw]}</Code>
          </div>
        </Panel>

        <Panel
          id="cat"
          title="Browse by category."
          sub={data ? `${data.categories.length} categories, from animals to weather.` : ' '}
          action={<Link className="pill pill-ink" to="/icons">All icons</Link>}
        >
          <div className="cats">
            {data?.categories.slice(0, 10).map((c) => {
              const sample = data.icons.filter((icon) => icon.c === c.id).slice(0, 4);
              return (
                <Link key={c.id} to={`/icons?cat=${c.id}`} className="panel-card cat">
                  <span className="cat-icons">
                    {sample.map((icon) => (
                      <Glyph key={icon.n} icon={icon} size={20} />
                    ))}
                  </span>
                  <span className="cat-name">{c.id.replace('-', ' & ')}</span>
                  <span className="cat-count">{c.count}</span>
                </Link>
              );
            })}
          </div>
        </Panel>

        <Panel
          id="license"
          title="Free and open source."
          sub="The MIT License, in short."
          action={<Link className="pill pill-ink" to="/docs/license">Read the license</Link>}
        >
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
        </Panel>
      </main>
      <div className="wrap">
        <Footer />
      </div>
    </>
  );
}
