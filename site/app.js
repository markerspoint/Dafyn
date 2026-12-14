(() => {
  const { icons, categories } = window.DAFYN;
  const STYLES = ['line', 'solid', 'duo'];
  const STYLE_NAMES = ['Line', 'Solid', 'Two-tone'];
  const $ = (selector) => document.querySelector(selector);
  const state = { style: 0, category: 'all', query: '' };

  const svg = (icon, style, id, size) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${size ? ` width="${size}" height="${size}"` : ''} aria-hidden="true">` +
    icon.s[style].split('MASK').join(id) +
    '</svg>';

  /* Toast */
  let toastTimer;
  const toast = (text) => {
    const el = $('#toast');
    el.textContent = text;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 1600);
  };
  const copy = async (text, done) => {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      toast('Copy failed: select the text instead');
    }
  };

  /* Hero showcase: a calm mix of the three styles */
  const picks = ['home', 'hard-hat', 'crane', 'calendar-check', 'wallet', 'chat-dots', 'camera', 'truck', 'heart', 'clipboard-check', 'map-pin', 'coffee', 'bell', 'gear', 'cloud-sun', 'shield-check', 'rocket', 'music', 'gift', 'lightbulb', 'bicycle', 'leaf', 'key', 'star'];
  const byName = new Map(icons.map((icon) => [icon.n, icon]));
  $('#showcase').innerHTML = picks
    .filter((name) => byName.has(name))
    .map((name, i) => {
      const style = i % 7 === 3 ? 1 : i % 5 === 1 ? 2 : 0;
      const tone = i === 3 || i === 16 ? ' is-accent' : i === 9 ? ' is-ink' : '';
      return `<div class="tile${tone}" style="animation-delay:${i * 30}ms">${svg(byName.get(name), tone ? 1 : style, `sc${i}`)}</div>`;
    })
    .join('');

  /* Package manager tabs, like other icon libraries: the choice is remembered */
  const MANAGERS = [
    ['pnpm', 'pnpm add'],
    ['yarn', 'yarn add'],
    ['npm', 'npm install'],
    ['bun', 'bun add'],
    ['deno', 'deno add npm:'],
  ];
  let manager = localStorage.getItem('dafyn-pm') || 'pnpm';
  const renderManagers = () => {
    document.querySelectorAll('.pm').forEach((box) => {
      const pkg = box.dataset.pkg;
      const [, command] = MANAGERS.find(([name]) => name === manager);
      const line = command.endsWith(':') ? `${command}${pkg}` : `${command} ${pkg}`;
      box.innerHTML =
        `<div class="pm-tabs" role="tablist" aria-label="Package manager">` +
        MANAGERS.map(([name]) => `<button class="pm-tab" type="button" role="tab" aria-selected="${name === manager}" data-pm="${name}">${name}</button>`).join('') +
        `</div><div class="pm-line"><code>${line.replace(pkg, `<b>${pkg}</b>`)}</code>` +
        `<button class="icon-btn" type="button" data-copy-line="${line}" aria-label="Copy the install command">` +
        `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1"/></g></svg></button></div>`;
    });
  };
  renderManagers();
  document.addEventListener('click', (event) => {
    const tab = event.target.closest('.pm-tab');
    if (tab) {
      manager = tab.dataset.pm;
      localStorage.setItem('dafyn-pm', manager);
      renderManagers();
    }
    const line = event.target.closest('[data-copy-line]');
    if (line) {
      copy(line.dataset.copyLine, 'Install command copied');
    }
  });

  /* Category chips */
  const label = (id) => id.replace('-', ' & ').replace(/^./, (c) => c.toUpperCase());
  $('#chips').innerHTML =
    `<button class="chip" type="button" role="tab" aria-selected="true" data-cat="all">All<span>${icons.length}</span></button>` +
    categories.map((c) => `<button class="chip" type="button" role="tab" aria-selected="false" data-cat="${c.id}">${label(c.id)}<span>${c.count}</span></button>`).join('');
  $('#chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.cat;
    document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', String(c === chip)));
    render();
  });

  /* Style switch */
  document.querySelectorAll('.segmented button').forEach((button) =>
    button.addEventListener('click', () => {
      state.style = Number(button.dataset.style);
      document.querySelectorAll('.segmented button').forEach((b) => b.setAttribute('aria-checked', String(b === button)));
      render();
    }),
  );

  /* Search: name first, then tags and category */
  const score = (icon, words) => {
    let total = 0;
    for (const word of words) {
      if (icon.n === word) total += 100;
      else if (icon.n.startsWith(word)) total += 40;
      else if (icon.n.includes(word)) total += 20;
      else if (icon.t.some((tag) => tag.includes(word))) total += 10;
      else if (icon.c.includes(word)) total += 4;
      else return 0;
    }
    return total;
  };

  let shown = [];
  const render = () => {
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    const pool = state.category === 'all' ? icons : icons.filter((icon) => icon.c === state.category);
    shown = words.length
      ? pool.map((icon) => [icon, score(icon, words)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).map(([icon]) => icon)
      : pool;
    $('#grid').innerHTML = shown
      .map((icon, i) => `<button class="cell" type="button" data-i="${i}" title="${icon.n}">${svg(icon, state.style, `g${i}`)}<span>${icon.n}</span></button>`)
      .join('');
    $('#icons-count').textContent = `${shown.length.toLocaleString()} ${shown.length === 1 ? 'icon' : 'icons'} · ${STYLE_NAMES[state.style].toLowerCase()}`;
    $('#empty').hidden = shown.length > 0;
    $('#empty-query').textContent = state.query.trim();
  };

  const query = $('#query');
  query.addEventListener('input', () => {
    state.query = query.value;
    render();
  });
  $('#clear').addEventListener('click', () => {
    query.value = '';
    state.query = '';
    render();
    query.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== query && !$('#detail').open) {
      event.preventDefault();
      query.focus();
      query.scrollIntoView({ block: 'center' });
    }
  });

  /* Detail sheet */
  const dialog = $('#detail');
  let current = null;
  let detailStyle = 0;
  const standalone = (icon, style) => svg(icon, style, `dafyn-${icon.n}`, 24);
  const jsx = (icon, style) =>
    `import { ${icon.k} } from 'dafyn';\n\n<${icon.k}${style ? ` variant="${STYLES[style]}"` : ''} />`;
  const fillDetail = () => {
    $('#detail-previews').innerHTML = STYLES.map(
      (_, s) => `<button class="preview" type="button" aria-pressed="${s === detailStyle}" data-s="${s}">${svg(current, s, `d${s}`)}<span>${STYLE_NAMES[s]}</span></button>`,
    ).join('');
    $('#detail-jsx').textContent = jsx(current, detailStyle);
    const link = $('#detail-download');
    link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(standalone(current, detailStyle));
    link.download = `${current.n}${detailStyle ? `-${STYLES[detailStyle]}` : ''}.svg`;
  };
  $('#grid').addEventListener('click', (event) => {
    const cell = event.target.closest('.cell');
    if (!cell) return;
    current = shown[Number(cell.dataset.i)];
    detailStyle = state.style;
    $('#detail-name').textContent = current.n;
    $('#detail-category').textContent = label(current.c);
    fillDetail();
    dialog.showModal();
  });
  $('#detail-previews').addEventListener('click', (event) => {
    const preview = event.target.closest('.preview');
    if (!preview) return;
    detailStyle = Number(preview.dataset.s);
    fillDetail();
  });
  dialog.addEventListener('click', (event) => {
    const copyButton = event.target.closest('[data-copy]');
    if (copyButton) {
      copyButton.dataset.copy === 'svg'
        ? copy(standalone(current, detailStyle), 'SVG copied')
        : copy(jsx(current, detailStyle), 'React code copied');
    }
    // A click on the backdrop closes it.
    if (event.target === dialog) dialog.close();
  });
  $('#detail-close').addEventListener('click', () => dialog.close());

  render();
})();
