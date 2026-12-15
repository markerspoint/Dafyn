import { useEffect, useMemo, useRef, useState } from 'react';
import { FrameworkPicker, Header } from '../components/ui.jsx';
import { FRAMEWORKS, Link, MOD_KEY, navigate, useFramework, useIcons } from '../lib.jsx';
import { PAGES } from './docsContent.jsx';

const routeOf = (page, fw) => (page.framework ? `/docs/${fw}/${page.id}` : `/docs/${page.id}`);
const titleOf = (page, fw) => (typeof page.title === 'function' ? page.title(fw) : page.title);

/** /docs, /docs/<page>, /docs/<framework>/<page> */
function pageFromPath(path) {
  const parts = path.replace(/^\/docs\/?/, '').split('/').filter(Boolean);
  if (parts.length === 2 && FRAMEWORKS[parts[0]]) {
    return { page: PAGES.find((p) => p.framework && p.id === parts[1]) ?? PAGES[0], fw: parts[0] };
  }
  return { page: PAGES.find((p) => !p.framework && p.id === parts[0]) ?? PAGES[0], fw: null };
}

export default function Docs({ path }) {
  const data = useIcons();
  const [fw, setFw] = useFramework();
  const { page, fw: pathFw } = pageFromPath(path);
  const [filter, setFilter] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const article = useRef(null);
  const search = useRef(null);

  // A framework in the address wins, and becomes the remembered one.
  useEffect(() => {
    if (pathFw && pathFw !== fw) setFw(pathFw);
  }, [pathFw]);
  const current = pathFw ?? fw;

  const pickFramework = (next) => {
    setFw(next);
    setMenuOpen(false); // on phones the drawer would hide the change
    // On a framework page, stay on it; anywhere else, go to that framework's setup guide.
    navigate(`/docs/${next}/${page.framework ? page.id : 'getting-started'}`);
  };

  const index = PAGES.indexOf(page);
  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];
  const title = titleOf(page, current);

  useEffect(() => {
    document.title = `${title} · Dafyn docs`;
  }, [title]);

  // "On this page", from the article's headings, and the one in view.
  const [headings, setHeadings] = useState([]);
  useEffect(() => {
    const list = [...(article.current?.querySelectorAll('h2[id]') ?? [])].map((h) => ({ id: h.id, text: h.textContent }));
    setHeadings(list);
    setActive(list[0]?.id ?? '');
  }, [path, current, data]);
  useEffect(() => {
    const onScroll = () => {
      let id = headings[0]?.id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 120) id = h.id;
      }
      setActive(id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [headings]);

  // Ctrl/Cmd K searches the docs; Escape closes the phone menu.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMenuOpen(true);
        search.current?.focus();
      }
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const groups = useMemo(() => {
    const words = filter.toLowerCase().trim();
    return [...new Set(PAGES.map((p) => p.group))]
      .map((group) => ({
        group,
        pages: PAGES.filter(
          (p) => p.group === group && (!words || titleOf(p, current).toLowerCase().includes(words) || group.toLowerCase().includes(words)),
        ),
      }))
      .filter((g) => g.pages.length);
  }, [filter, current]);

  return (
    <div className="docs">
      <div className="docs-top">
        <button className="copy menu-btn" type="button" aria-label="Open the docs menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <Header current="docs" />
      </div>

      <aside className={`sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Docs">
        <label className="side-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </g>
          </svg>
          <input ref={search} type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search" aria-label="Search the docs" />
          <kbd>{MOD_KEY}</kbd>
        </label>
        <nav onClick={(e) => e.target.closest('a') && setMenuOpen(false)}>
          {groups.map(({ group, pages }) => (
            <div className="side-group" key={group}>
              <h2>{group}</h2>
              {group === 'Framework' && !filter && <FrameworkPicker value={current} onChange={pickFramework} />}
              {pages.map((p) => (
                <Link key={p.id} to={routeOf(p, current)} aria-current={p === page ? 'page' : undefined}>
                  {p.framework ? (p.id === 'overview' ? 'Overview' : 'Getting started') : titleOf(p, current)}
                </Link>
              ))}
            </div>
          ))}
          {!groups.length && <p className="side-empty">No pages match “{filter}”.</p>}
        </nav>
      </aside>
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}

      <main className="article" ref={article}>
        <p className="crumb">{page.group === 'Framework' ? `Framework · ${FRAMEWORKS[current].label}` : page.group}</p>
        <h1>{title}</h1>
        {page.body({ data, fw: current })}
        <nav className="pager" aria-label="More pages">
          {prev && (
            <Link className="prev" to={routeOf(prev, current)}>
              <small>Previous</small>
              {titleOf(prev, current)}
            </Link>
          )}
          {next && (
            <Link className="next" to={routeOf(next, current)}>
              <small>Next</small>
              {titleOf(next, current)}
            </Link>
          )}
        </nav>
      </main>

      <aside className="toc" aria-label="On this page">
        <p className="toc-title">On this page</p>
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className={active === h.id ? 'is-active' : undefined}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(h.id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
            }}
          >
            {h.text}
          </a>
        ))}
      </aside>
    </div>
  );
}
