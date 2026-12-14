(() => {
  /* ---------- Frameworks: every code sample is written for the one picked ---------- */
  const FRAMEWORKS = {
    react: { label: 'React', colour: '#38bdf8', lang: 'tsx', from: 'dafyn' },
    vue: { label: 'Vue', colour: '#42b883', lang: 'vue', from: 'dafyn/vue' },
    svelte: { label: 'Svelte', colour: '#ff3e00', lang: 'svelte', from: 'dafyn/svelte' },
    angular: { label: 'Angular', colour: '#dd0031', lang: 'ts', from: 'dafyn/web' },
    web: { label: 'Web component', colour: '#7c5ce6', lang: 'html', from: 'dafyn/web' },
    svg: { label: 'Plain SVG', colour: '#6f6f6c', lang: 'html', from: 'dafyn/svg' },
  };
  let fw = localStorage.getItem('dafyn-fw');
  if (!FRAMEWORKS[fw]) fw = 'react';

  const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const code = (text) => `<pre class="code"><code>${esc(text.trim())}</code></pre>`;
  const inline = (text) => `<code>${esc(text)}</code>`;

  /* One usage sample per framework, given the props to show. */
  const usage = (props = {}, name = 'hard-hat', component = 'HardHatIcon') => {
    const jsxProps = Object.entries(props).map(([k, v]) => (typeof v === 'number' ? ` ${k}={${v}}` : ` ${k}="${v}"`)).join('');
    const vueProps = Object.entries(props).map(([k, v]) => (typeof v === 'number' ? ` :${k}="${v}"` : ` ${k}="${v}"`)).join('');
    const attrs = Object.entries(props)
      .map(([k, v]) => ` ${k === 'title' ? 'label' : k === 'className' || k === 'class' ? 'class' : k}="${v}"`)
      .join('');
    switch (fw) {
      case 'react':
        return code(`import { ${component} } from 'dafyn';\n\nexport function Example() {\n  return <${component}${jsxProps} />;\n}`);
      case 'vue':
        return code(`<script setup>\nimport { ${component} } from 'dafyn/vue';\n</script>\n\n<template>\n  <${component}${vueProps.replace(' className=', ' class=')} />\n</template>`);
      case 'svelte':
        return code(`<script>\n  import { ${component} } from 'dafyn/svelte';\n</script>\n\n<${component}${jsxProps.replace(' className=', ' class=').replace(/=\{(\d+)\}/g, '={$1}')} />`);
      case 'angular':
        return code(`// main.ts: import each icon you use, once\nimport 'dafyn/web/${name}';\n\n// app.component.ts\n@Component({\n  selector: 'app-root',\n  schemas: [CUSTOM_ELEMENTS_SCHEMA],\n  template: \`<dafyn-icon name="${name}"${attrs}></dafyn-icon>\`,\n})\nexport class AppComponent {}`);
      case 'web':
        return code(`<script type="module">\n  import 'dafyn/web/${name}';\n</script>\n\n<dafyn-icon name="${name}"${attrs}></dafyn-icon>`);
      default: {
        const variant = props.variant ?? 'line';
        const size = props.size ?? 24;
        return code(`<img src="/node_modules/dafyn/svg/${variant}/${name}.svg" width="${size}" height="${size}" alt="${props.title ?? ''}">`);
      }
    }
  };

  const icons = new Map(window.DAFYN.icons.map((icon) => [icon.n, icon]));
  let uid = 0;
  const glyph = (name, style = 0) => {
    const icon = icons.get(name);
    return icon ? `<svg viewBox="0 0 24 24" aria-hidden="true">${icon.s[style].split('MASK').join('dm' + ++uid)}</svg>` : '';
  };

  /* ---------- Pages ---------- */
  const fwName = () => FRAMEWORKS[fw].label;
  const PAGES = [
    {
      group: 'Introduction',
      id: 'what-is-dafyn',
      title: 'What is Dafyn?',
      render: () => `
<p class="lead">Dafyn is a set of 1,000 hand-drawn SVG icons. Every icon comes in three styles, line, solid and two-tone, and works in React, Vue, Svelte, Angular and plain HTML.</p>
<h2 id="available-icons">Available icons</h2>
<p>The set covers 20 categories: navigation, arrows, actions, files, communication, people, time, money, construction, buildings, transport, maps, devices, media, weather, safety, data, commerce, security and home life. <a href="/icons/">Browse all 1,000</a>.</p>
<div class="icon-row"><span>${glyph('home')}Line</span><span>${glyph('home', 1)}Solid</span><span>${glyph('home', 2)}Two-tone</span></div>
<h3 id="one-set-of-rules">One set of rules</h3>
<p>Every icon is drawn to the same rules: a 24px grid, a 2px round line, chunky shapes that fill the frame and soft, rounded corners. That is why any two Dafyn icons sit well together.</p>
<h2 id="code-optimization">Code optimization</h2>
<p>Each icon is its own small module, about 1 kB. Bundlers only include the icons you import, so a page downloads just the icons it shows.</p>
<h2 id="accessibility">Accessibility</h2>
<p>Icons are hidden from screen readers by default, since most sit next to a text label. Give an icon a title when it stands alone, and it is read out instead. See <a href="#/accessibility">Accessibility</a>.</p>
<h2 id="official-packages">Official packages</h2>
<p>One package, <code>dafyn</code>, holds everything:</p>
<div class="table-wrap"><table>
<thead><tr><th>Framework</th><th>Import from</th></tr></thead>
<tbody>
<tr><td>React, Preact</td><td><code>dafyn</code></td></tr>
<tr><td>Vue 3</td><td><code>dafyn/vue</code></td></tr>
<tr><td>Svelte 4 and 5</td><td><code>dafyn/svelte</code></td></tr>
<tr><td>Angular, Solid, Lit, Astro, HTML</td><td><code>dafyn/web/&lt;name&gt;</code> and <code>&lt;dafyn-icon&gt;</code></td></tr>
<tr><td>Any (markup)</td><td><code>toSvg()</code> from <code>dafyn/web</code></td></tr>
<tr><td>Files</td><td><code>dafyn/svg/&lt;style&gt;/&lt;name&gt;.svg</code></td></tr>
</tbody></table></div>
<h2 id="license">License</h2>
<p>Dafyn is free to use, but not open source. See <a href="#/license">License</a>.</p>`,
    },
    {
      group: 'Introduction',
      id: 'installation',
      title: 'Installation',
      render: () => `
<p class="lead">Install the <code>dafyn</code> package with your package manager. It works the same with all of them.</p>
<div data-pm="dafyn"></div>
<h2 id="pick-your-framework">Pick your framework</h2>
<p>Then import from the entry point for your framework. The framework picker in the menu switches every example in these docs.</p>
<div class="table-wrap"><table>
<thead><tr><th>Framework</th><th>Import</th></tr></thead>
<tbody>
<tr><td><a href="#/react/getting-started">React</a></td><td><code>import { HomeIcon } from 'dafyn'</code></td></tr>
<tr><td><a href="#/vue/getting-started">Vue</a></td><td><code>import { HomeIcon } from 'dafyn/vue'</code></td></tr>
<tr><td><a href="#/svelte/getting-started">Svelte</a></td><td><code>import { HomeIcon } from 'dafyn/svelte'</code></td></tr>
<tr><td><a href="#/angular/getting-started">Angular</a></td><td><code>import 'dafyn/web/home'</code></td></tr>
<tr><td><a href="#/web/getting-started">Web component</a></td><td><code>import 'dafyn/web/home'</code></td></tr>
<tr><td><a href="#/svg/getting-started">Plain SVG</a></td><td><code>dafyn/svg/line/home.svg</code></td></tr>
</tbody></table></div>
<h2 id="without-a-build-step">Without a build step</h2>
<p>Load the web component straight from a CDN:</p>
${code(`<script type="module" src="https://esm.sh/dafyn/web/home"></script>\n\n<dafyn-icon name="home"></dafyn-icon>`)}`,
    },
    {
      group: 'Introduction',
      id: 'styles',
      title: 'The three styles',
      render: () => `
<p class="lead">Every icon comes in three styles, built from one drawing so they always match.</p>
<div class="icon-row"><span>${glyph('bell')}line</span><span>${glyph('bell', 1)}solid</span><span>${glyph('bell', 2)}duo</span></div>
<div class="table-wrap"><table>
<thead><tr><th>Style</th><th>Value</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td>Line</td><td><code>line</code></td><td>The default: pages, buttons, lists.</td></tr>
<tr><td>Solid</td><td><code>solid</code></td><td>The selected state: the tab or page you are on.</td></tr>
<tr><td>Two-tone</td><td><code>duo</code></td><td>A softer look: menus, tiles, empty states.</td></tr>
</tbody></table></div>
<h2 id="choosing-a-style">Choosing a style</h2>
${usage({ variant: 'solid' })}
<p>A common pattern is line for everything, and solid for the item that is active, like the current tab in a bottom bar.</p>`,
    },

    /* Framework pages: rewritten for the framework picked. */
    {
      group: 'Framework',
      id: 'overview',
      framework: true,
      title: () => `${fwName()}`,
      render: () => {
        const intro = {
          react: `One React component per icon. Each takes ${inline('variant')}, ${inline('size')} and ${inline('title')}, plus any SVG attribute like ${inline('className')}. They also work in Preact through ${inline('preact/compat')}.`,
          vue: `One Vue 3 component per icon, with ${inline('variant')}, ${inline('size')} and ${inline('title')} props. Attributes like ${inline('class')} pass through to the SVG.`,
          svelte: `One component per icon, for Svelte 4 and Svelte 5. Props: ${inline('variant')}, ${inline('size')} and ${inline('title')}; other attributes pass through.`,
          angular: `Angular uses the ${inline('<dafyn-icon>')} web component. Import each icon you use once, then write the element in any template.`,
          web: `The ${inline('<dafyn-icon>')} element works in any framework, Solid, Lit, Astro and plain HTML included. Import each icon you use, or ${inline('dafyn/web/all')} for every one.`,
          svg: `Every icon is a file: ${inline('svg/line/<name>.svg')}, ${inline('svg/solid/<name>.svg')} and ${inline('svg/duo/<name>.svg')}. Use them as images, inline them, or import them with your bundler.`,
        }[fw];
        return `
<p class="lead">${intro}</p>
<h2 id="example">Example</h2>
${usage({ variant: 'solid', size: 32 })}
<h2 id="next">Next</h2>
<p><a href="#/${fw}/getting-started">Getting started with ${fwName()}</a></p>`;
      },
    },
    {
      group: 'Framework',
      id: 'getting-started',
      framework: true,
      title: () => `Getting started with ${fwName()}`,
      render: () => {
        const props =
          fw === 'svg'
            ? ''
            : `
<h2 id="props">Props</h2>
<div class="table-wrap"><table>
<thead><tr><th>${fw === 'angular' || fw === 'web' ? 'Attribute' : 'Prop'}</th><th>Type</th><th>Default</th><th>What it does</th></tr></thead>
<tbody>
${fw === 'angular' || fw === 'web' ? '<tr><td><code>name</code></td><td>string</td><td></td><td>Which icon, like <code>hard-hat</code>.</td></tr>' : ''}
<tr><td><code>variant</code></td><td><code>'line' | 'solid' | 'duo'</code></td><td><code>line</code></td><td>The style.</td></tr>
<tr><td><code>size</code></td><td>number or string</td><td><code>24</code></td><td>Width and height.</td></tr>
<tr><td><code>${fw === 'angular' || fw === 'web' ? 'label' : 'title'}</code></td><td>string</td><td></td><td>Names the icon for screen readers. Without it the icon is hidden from them.</td></tr>
</tbody></table></div>`;
        const extra = {
          angular: `<h2 id="custom-elements">Allow custom elements</h2><p>Add ${inline('CUSTOM_ELEMENTS_SCHEMA')} to the ${inline('schemas')} of each component that uses ${inline('<dafyn-icon>')}, or of your module.</p>`,
          web: `<h2 id="as-markup">As markup</h2><p>Need the SVG markup itself, say on a server? Use ${inline('toSvg')}:</p>${code(`import { toSvg } from 'dafyn/web';\nimport hardHat from 'dafyn/web/hard-hat';\n\nconst markup = toSvg(hardHat, { variant: 'solid', size: 32 });`)}`,
          svg: `<h2 id="inline">Inline</h2><p>Open the file, or copy it from the <a href="/icons/">icon browser</a>, and paste the SVG into your page. It uses ${inline('currentColor')}, so it takes the text colour.</p>`,
        }[fw] ?? '';
        return `
<p class="lead">Install the package, then add an icon.</p>
<h2 id="install">Install</h2>
<div data-pm="dafyn"></div>
<h2 id="usage">Usage</h2>
${usage()}
${props}
${extra}`;
      },
    },

    {
      group: 'Basics',
      id: 'color',
      title: 'Color',
      render: () => `
<p class="lead">Icons take the colour of the text around them (${inline('currentColor')}), so they follow your theme and dark mode with no extra work.</p>
<h2 id="set-a-colour">Set a colour</h2>
${usage({ class: 'text-green-700' })}
<p>Any CSS that sets ${inline('color')} works: a class, an inline style, or the parent's colour.</p>
<h2 id="two-tone-colour">Two-tone colour</h2>
<p>The two-tone style paints its soft fill in the same colour at 18% strength, so it matches whatever colour you choose.</p>`,
    },
    {
      group: 'Basics',
      id: 'sizing',
      title: 'Sizing',
      render: () => `
<p class="lead">Icons are drawn on a 24px grid and are 24px by default. Change it with ${inline('size')}.</p>
${usage({ size: 32 })}
<h2 id="with-css">With CSS</h2>
<p>CSS width and height win over the size attribute, so utility classes like ${inline('size-5')} or ${inline('w-8 h-8')} work too.</p>
<h2 id="good-sizes">Good sizes</h2>
<p>The 2px line looks best at 20, 24, 32 and 48px. Below 16px, details start to blur.</p>`,
    },
    {
      group: 'Basics',
      id: 'variants',
      title: 'Styles',
      render: () => `
<p class="lead">Pick a style with ${inline('variant')}: ${inline('line')} (default), ${inline('solid')} or ${inline('duo')}.</p>
${usage({ variant: 'duo' })}
<p>See <a href="#/styles">The three styles</a> for when to use each.</p>`,
    },

    {
      group: 'Advanced',
      id: 'typescript',
      title: 'TypeScript',
      render: () => `
<p class="lead">Dafyn ships its own types for every entry point. No ${inline('@types')} package is needed.</p>
${code(
        {
          react: `import type { DafynIconProps, DafynVariant } from 'dafyn';\n\nconst variant: DafynVariant = 'solid';`,
          vue: `import type { DafynIconProps, DafynVariant } from 'dafyn/vue';`,
          svelte: `import type { DafynIconProps, DafynVariant } from 'dafyn/svelte';`,
          angular: `// <dafyn-icon> is typed on HTMLElementTagNameMap\nconst icon = document.querySelector('dafyn-icon'); // DafynIconElement`,
          web: `import { toSvg, type DafynVariant } from 'dafyn/web';`,
          svg: `// SVG files have no types. icons.json lists every name, category and tag.\nimport icons from 'dafyn/icons.json';`,
        }[fw],
      )}`,
    },
    {
      group: 'Advanced',
      id: 'accessibility',
      title: 'Accessibility',
      render: () => `
<p class="lead">Most icons sit next to a word, so Dafyn hides them from screen readers by default (${inline('aria-hidden="true"')}).</p>
<h2 id="icon-only-buttons">Icon-only buttons</h2>
<p>When an icon stands alone, name it. The icon then gets ${inline('role="img"')} and a ${inline('<title>')}.</p>
${usage({ title: 'Settings' }, 'gear', 'GearIcon')}
<p>For a button, naming the button itself (${inline('aria-label')}) is usually better than naming the icon.</p>
<h2 id="colour-contrast">Colour contrast</h2>
<p>Give icons that carry meaning at least 3:1 contrast with their background.</p>`,
    },
    {
      group: 'Advanced',
      id: 'global-styling',
      title: 'Global styling',
      render: () => `
<p class="lead">Every Dafyn icon is a plain ${inline('<svg>')} that takes the text colour, so a little CSS styles them all.</p>
${code(
        fw === 'angular' || fw === 'web'
          ? `dafyn-icon {\n  color: #2f7d3a;\n}\n\nbutton dafyn-icon {\n  vertical-align: -0.125em;\n}`
          : `/* Line icons up with text */\n.icon {\n  vertical-align: -0.125em;\n}`,
      )}
<p>To change every icon's default size or style, wrap it in your own component that passes the props you want.</p>`,
    },
    {
      group: 'Advanced',
      id: 'tree-shaking',
      title: 'Bundle size',
      render: () => `
<p class="lead">Each icon is its own module of about 1 kB, so your bundle holds only the icons you import.</p>
<h2 id="import-what-you-use">Import what you use</h2>
${code(
        {
          react: `import { HomeIcon, GearIcon } from 'dafyn'; // only these two are bundled`,
          vue: `import { HomeIcon, GearIcon } from 'dafyn/vue';`,
          svelte: `import { HomeIcon, GearIcon } from 'dafyn/svelte';`,
          angular: `import 'dafyn/web/home';\nimport 'dafyn/web/gear';`,
          web: `import 'dafyn/web/home';\nimport 'dafyn/web/gear';\n\n// Every icon (about 1.5 MB, for prototypes only):\nimport 'dafyn/web/all';`,
          svg: `<!-- Each file loads on its own -->\n<img src="/node_modules/dafyn/svg/line/home.svg" alt="">`,
        }[fw],
      )}
<p>Avoid ${inline("import * as icons from 'dafyn'")} in app code: it pulls in all 1,000.</p>`,
    },
    {
      group: 'Advanced',
      id: 'dynamic-icons',
      title: 'Dynamic icons',
      render: () => `
<p class="lead">When the icon comes from data, like a menu built from a list, keep a small map of the icons you need.</p>
${code(
        {
          react: `import { HomeIcon, GearIcon, UserIcon } from 'dafyn';\n\nconst ICONS = { home: HomeIcon, gear: GearIcon, user: UserIcon };\n\nfunction MenuIcon({ name }: { name: keyof typeof ICONS }) {\n  const Icon = ICONS[name];\n  return <Icon />;\n}`,
          vue: `<script setup>\nimport { HomeIcon, GearIcon } from 'dafyn/vue';\nconst ICONS = { home: HomeIcon, gear: GearIcon };\ndefineProps(['name']);\n</script>\n\n<template>\n  <component :is="ICONS[name]" />\n</template>`,
          svelte: `<script>\n  import { HomeIcon, GearIcon } from 'dafyn/svelte';\n  export let name;\n  const ICONS = { home: HomeIcon, gear: GearIcon };\n</script>\n\n<svelte:component this={ICONS[name]} />`,
          angular: `<!-- The element takes its icon from an attribute -->\n<dafyn-icon [attr.name]="item.icon"></dafyn-icon>`,
          web: `<dafyn-icon name="home"></dafyn-icon>\n<script>\n  document.querySelector('dafyn-icon').setAttribute('name', 'gear');\n</script>`,
          svg: `<img :src="\`/node_modules/dafyn/svg/line/\${name}.svg\`" alt="">`,
        }[fw],
      )}`,
    },
    {
      group: 'Advanced',
      id: 'server-rendering',
      title: 'Server rendering',
      render: () => `
<p class="lead">React, Vue and Svelte icons render on the server like any other component, with Next.js, Nuxt, SvelteKit and the rest.</p>
<p>The ${inline('<dafyn-icon>')} element draws itself in the browser. When you need the markup on the server, use ${inline('toSvg')}:</p>
${code(`import { toSvg } from 'dafyn/web';\nimport bell from 'dafyn/web/bell';\n\nconst html = toSvg(bell, { variant: 'solid' });`)}`,
    },

    {
      group: 'Resources',
      id: 'license',
      title: 'License',
      render: () => `
<p class="lead">Dafyn is free to use, but it is not open source.</p>
<h2 id="you-may">You may</h2>
<ul><li>Use the icons in your own websites, apps, documents and printouts, personal or commercial.</li><li>Change their size and colour.</li><li>Ship them inside the products you build, client work included.</li></ul>
<h2 id="you-may-not">You may not</h2>
<ul><li>Sell or share Dafyn as an icon pack, font or design kit.</li><li>Publish the icons, or edited versions, as your own.</li><li>Use them to make or train another icon set.</li><li>Use them in a logo or trademark.</li></ul>
<p>Read the full <a href="https://github.com/markerspoint/Dafyn/blob/main/LICENSE.md" rel="noopener">license</a>.</p>`,
    },
    {
      group: 'Resources',
      id: 'design-rules',
      title: 'Design rules',
      render: () => `
<p class="lead">Every Dafyn icon follows the same rules, so the set reads as one.</p>
<ul><li>A 24px grid, drawn inside 2 to 22.</li><li>A 2px line with round ends and corners.</li><li>Chunky shapes that fill the frame, never small shapes floating in the middle.</li><li>Soft corners: rounded squares over circles where a container is needed.</li><li>At most three or four details inside an icon.</li></ul>
<p>The full rules are in <a href="https://github.com/markerspoint/Dafyn/blob/main/STYLE.md" rel="noopener">STYLE.md</a>.</p>`,
    },
    {
      group: 'Resources',
      id: 'request-an-icon',
      title: 'Request an icon',
      render: () => `
<p class="lead">Missing an icon? Ask for it.</p>
<p>Open an issue on <a href="https://github.com/markerspoint/Dafyn/issues" rel="noopener">GitHub</a> with the icon you need and where you would use it.</p>`,
    },
  ];

  /* ---------- Routing: #/<page> and #/<framework>/<page> ---------- */
  const routeOf = (page) => (page.framework ? `#/${fw}/${page.id}` : `#/${page.id}`);
  const parse = () => {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts.length === 2 && FRAMEWORKS[parts[0]]) {
      setFramework(parts[0], false);
      return PAGES.find((p) => p.framework && p.id === parts[1]) ?? PAGES[0];
    }
    return PAGES.find((p) => !p.framework && p.id === parts[0]) ?? PAGES[0];
  };
  const titleOf = (page) => (typeof page.title === 'function' ? page.title() : page.title);

  function setFramework(next, reroute = true) {
    if (!FRAMEWORKS[next] || next === fw) return;
    fw = next;
    localStorage.setItem('dafyn-fw', fw);
    if (reroute) {
      // Read the address without parse(), which would set the framework back to the one in it.
      const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      if (parts.length === 2 && FRAMEWORKS[parts[0]]) location.hash = `#/${fw}/${parts[1]}`;
      else render();
    }
  }

  /* ---------- Sidebar ---------- */
  const sideNav = document.getElementById('side-nav');
  const renderSidebar = (filter = '') => {
    const words = filter.toLowerCase().trim();
    const current = parse();
    const groups = [...new Set(PAGES.map((p) => p.group))];
    const html = groups
      .map((group) => {
        const pages = PAGES.filter((p) => p.group === group && (!words || titleOf(p).toLowerCase().includes(words) || group.toLowerCase().includes(words)));
        if (!pages.length) return '';
        const picker =
          group === 'Framework' && !words
            ? `<div class="fw-picker" style="--fw:${FRAMEWORKS[fw].colour}"><span class="fw-dot" aria-hidden="true"></span><select id="fw-select" aria-label="Framework">${Object.entries(FRAMEWORKS)
                .map(([id, f]) => `<option value="${id}"${id === fw ? ' selected' : ''}>${f.label}</option>`)
                .join('')}</select></div>`
            : '';
        const links = pages
          .map((p) => `<a href="${routeOf(p)}"${p === current ? ' aria-current="page"' : ''}>${p.framework ? (p.id === 'overview' ? 'Overview' : 'Getting started') : titleOf(p)}</a>`)
          .join('');
        return `<div class="side-group"><h2>${group}</h2>${picker}${links}</div>`;
      })
      .join('');
    sideNav.innerHTML = html || `<p class="side-empty">No pages match “${esc(filter)}”.</p>`;
    document.getElementById('fw-select')?.addEventListener('change', (event) => setFramework(event.target.value));
  };

  const search = document.getElementById('side-search');
  search.addEventListener('input', () => renderSidebar(search.value));
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openMenu();
      search.focus();
    }
    if (event.key === 'Escape') closeMenu();
  });

  /* ---------- Phone menu ---------- */
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  const menuButton = document.getElementById('menu-btn');
  const openMenu = () => {
    sidebar.classList.add('is-open');
    scrim.hidden = false;
    menuButton.setAttribute('aria-expanded', 'true');
  };
  function closeMenu() {
    sidebar.classList.remove('is-open');
    scrim.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
  menuButton.addEventListener('click', () => (sidebar.classList.contains('is-open') ? closeMenu() : openMenu()));
  scrim.addEventListener('click', closeMenu);
  sideNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  /* ---------- Article, "On this page", next and previous ---------- */
  const article = document.getElementById('article');
  const toc = document.getElementById('toc');
  function render() {
    const page = parse();
    const index = PAGES.indexOf(page);
    const prev = PAGES[index - 1];
    const next = PAGES[index + 1];
    const crumb = page.group === 'Framework' ? `Framework · ${fwName()}` : page.group;
    article.innerHTML =
      `<p class="crumb">${crumb}</p><h1>${titleOf(page)}</h1>` +
      page.render() +
      `<nav class="pager" aria-label="More pages">` +
      (prev ? `<a class="prev" href="${routeOf(prev)}"><small>Previous</small>${titleOf(prev)}</a>` : '') +
      (next ? `<a class="next" href="${routeOf(next)}"><small>Next</small>${titleOf(next)}</a>` : '') +
      '</nav>';
    document.title = `${titleOf(page)} · Dafyn docs`;

    const headings = [...article.querySelectorAll('h2[id]')];
    toc.innerHTML = headings.length
      ? headings.map((h) => `<a href="#${h.id}" data-target="${h.id}">${h.textContent}</a>`).join('')
      : '<a href="#article">Top</a>';

    window.Dafyn.renderManagers();
    window.Dafyn.addCodeCopy(article);
    renderSidebar(search.value);
  }

  // "On this page" scrolls within the page without changing the route.
  toc.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-target]');
    if (!link) return;
    event.preventDefault();
    document.getElementById(link.dataset.target)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  // Highlight the section in view.
  window.addEventListener(
    'scroll',
    () => {
      const headings = [...article.querySelectorAll('h2[id]')];
      let active = headings[0]?.id;
      for (const h of headings) if (h.getBoundingClientRect().top < 120) active = h.id;
      toc.querySelectorAll('a').forEach((a) => a.classList.toggle('is-active', a.dataset.target === active));
    },
    { passive: true },
  );

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
  });
  render();
})();
