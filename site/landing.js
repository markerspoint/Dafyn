(() => {
  const { icons } = window.DAFYN;
  const byName = new Map(icons.map((icon) => [icon.n, icon]));
  let uid = 0;
  const svg = (name, style) => {
    const icon = byName.get(name);
    return icon ? `<svg viewBox="0 0 24 24" aria-hidden="true">${icon.s[style].split('MASK').join('lm' + ++uid)}</svg>` : '';
  };

  /* Colourful tiles: each a soft tint with its icon in the deeper shade of the same hue. */
  const TONES = [
    ['#ffe4dc', '#e2552c'], ['#fff1c9', '#b88300'], ['#dff5e3', '#2f8a3e'], ['#dcecff', '#2d6fd2'],
    ['#ece4ff', '#6a48d6'], ['#ffe0ee', '#c93b78'], ['#d9f5f3', '#178a83'], ['#f1ecdf', '#7c6a45'],
  ];
  const TILES = [
    'home', 'hard-hat', 'crane', 'calendar-check', 'wallet', 'chat-dots', 'camera', 'truck', 'heart', 'clipboard-check',
    'map-pin', 'coffee', 'bell', 'gear', 'cloud-sun', 'shield-check', 'rocket', 'music', 'gift', 'lightbulb',
    'bicycle', 'leaf', 'key', 'star', 'excavator', 'piggy-bank', 'face-happy', 'umbrella', 'pizza', 'paper-plane',
  ];
  const tiles = document.getElementById('tiles');
  const styles = new Map();
  const STYLE_NAMES = ['line', 'solid', 'two-tone'];
  tiles.innerHTML = TILES.filter((name) => byName.has(name))
    .map((name, i) => {
      const [bg, ink] = TONES[(i * 3) % TONES.length];
      const style = i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0;
      styles.set(name, style);
      return `<button class="tile" type="button" data-name="${name}" style="--t-bg:${bg};--t-ink:${ink};animation-delay:${i * 18}ms" aria-label="${name.replace(/-/g, ' ')}, ${STYLE_NAMES[style]}">${svg(name, style)}</button>`;
    })
    .join('');
  tiles.addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile) return;
    const name = tile.dataset.name;
    const next = (styles.get(name) + 1) % 3;
    styles.set(name, next);
    tile.innerHTML = svg(name, next);
    tile.setAttribute('aria-label', `${name.replace(/-/g, ' ')}, ${STYLE_NAMES[next]}`);
    tile.classList.remove('is-pop');
    void tile.offsetWidth;
    tile.classList.add('is-pop');
  });

  /* Sampler: the same 20 icons in each style. */
  const SAMPLE = [
    'search', 'bell', 'user', 'calendar', 'chat', 'heart', 'star', 'camera', 'folder', 'lock',
    'mail', 'cart', 'map', 'clock', 'trash', 'edit', 'download', 'share', 'gear', 'home',
  ];
  document.getElementById('sampler').innerHTML = ['Line', 'Solid', 'Two-tone']
    .map(
      (label, style) =>
        `<div class="sampler-col"><h3>${label}</h3><div class="sampler-icons">` +
        SAMPLE.map((name) => `<span title="${name}">${svg(name, style)}</span>`).join('') +
        '</div></div>',
    )
    .join('');

  /* What you get: a busy grid, and one icon in its three styles. */
  const GRID = [
    'excavator', 'bulldozer', 'scaffold', 'blueprint', 'hammer', 'drill', 'safety-vest', 'cone', 'ladder', 'paint-roller', 'toolbox', 'crane',
    'wallet', 'coins', 'receipt', 'calculator', 'bank', 'credit-card', 'cloud', 'sun', 'moon', 'umbrella', 'leaf', 'flower',
  ];
  document.getElementById('art-grid').innerHTML = GRID.map((name) => `<span>${svg(name, 0)}</span>`).join('');
  document.getElementById('art-styles').innerHTML = ['Line', 'Solid', 'Two-tone']
    .map((label, style) => `<span>${svg('hard-hat', style)}${label}</span>`)
    .join('');
})();
