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
  const label = (id) => id.replace('-', ' & ').replace(/^./, (c) => c.toUpperCase());

  /* Deep links: /icons/?q=hat&style=solid */
  const params = new URLSearchParams(location.search);
  state.query = params.get('q') ?? '';
  state.style = Math.max(0, STYLES.indexOf(params.get('style') ?? 'line'));
  $('#query').value = state.query;

  /* Category chips */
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
  const syncStyle = () =>
    document.querySelectorAll('.segmented button').forEach((b) => b.setAttribute('aria-checked', String(Number(b.dataset.style) === state.style)));
  document.querySelectorAll('.segmented button').forEach((button) =>
    button.addEventListener('click', () => {
      state.style = Number(button.dataset.style);
      syncStyle();
      render();
    }),
  );
  syncStyle();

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
    const button = event.target.closest('[data-copy-kind]');
    if (button) {
      button.dataset.copyKind === 'svg'
        ? window.Dafyn.copy(standalone(current, detailStyle), 'SVG copied')
        : window.Dafyn.copy(jsx(current, detailStyle), 'React code copied');
    }
    // A click on the backdrop closes it.
    if (event.target === dialog) dialog.close();
  });
  $('#detail-close').addEventListener('click', () => dialog.close());

  render();
})();
