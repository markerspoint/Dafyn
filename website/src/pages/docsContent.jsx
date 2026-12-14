import { Code, Install } from '../components/ui.jsx';
import { FRAMEWORKS, Link, NamedGlyph } from '../lib.jsx';

/** The same example written for the framework picked. */
export function usage(fw, props = {}, name = 'hard-hat', component = 'HardHatIcon') {
  const jsxProps = Object.entries(props).map(([k, v]) => (typeof v === 'number' ? ` ${k}={${v}}` : ` ${k}="${v}"`)).join('');
  const vueProps = Object.entries(props).map(([k, v]) => (typeof v === 'number' ? ` :${k}="${v}"` : ` ${k}="${v}"`)).join('');
  const attrs = Object.entries(props).map(([k, v]) => ` ${k === 'title' ? 'label' : k}="${v}"`).join('');
  switch (fw) {
    case 'react':
      return `import { ${component} } from 'dafyn';\n\nexport function Example() {\n  return <${component}${jsxProps.replace(' class=', ' className=')} />;\n}`;
    case 'vue':
      return `<script setup>\nimport { ${component} } from 'dafyn/vue';\n</script>\n\n<template>\n  <${component}${vueProps} />\n</template>`;
    case 'svelte':
      return `<script>\n  import { ${component} } from 'dafyn/svelte';\n</script>\n\n<${component}${jsxProps} />`;
    case 'angular':
      return `// main.ts: import each icon you use, once\nimport 'dafyn/web/${name}';\n\n// app.component.ts\n@Component({\n  selector: 'app-root',\n  schemas: [CUSTOM_ELEMENTS_SCHEMA],\n  template: \`<dafyn-icon name="${name}"${attrs}></dafyn-icon>\`,\n})\nexport class AppComponent {}`;
    case 'web':
      return `<script type="module">\n  import 'dafyn/web/${name}';\n</script>\n\n<dafyn-icon name="${name}"${attrs}></dafyn-icon>`;
    default: {
      const variant = props.variant ?? 'line';
      const size = props.size ?? 24;
      return `<img src="/node_modules/dafyn/svg/${variant}/${name}.svg" width="${size}" height="${size}" alt="${props.title ?? ''}">`;
    }
  }
}

const H2 = ({ id, children }) => <h2 id={id}>{children}</h2>;
const Table = ({ head, rows }) => (
  <div className="table-wrap">
    <table>
      <thead>
        <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
);
const IconRow = ({ data, name, labels = ['Line', 'Solid', 'Two-tone'] }) => (
  <div className="icon-row">
    {labels.map((l, s) => (
      <span key={l}>
        <NamedGlyph data={data} name={name} style={s} size={30} />
        {l}
      </span>
    ))}
  </div>
);
const isElement = (fw) => fw === 'angular' || fw === 'web';

/** Every docs page. A framework page is rewritten for the framework picked. */
export const PAGES = [
  {
    group: 'Introduction',
    id: 'what-is-dafyn',
    title: 'What is Dafyn?',
    body: ({ data }) => (
      <>
        <p className="lead">
          Dafyn is a set of {data ? data.icons.length.toLocaleString() : ''} hand-drawn SVG icons. Every icon comes in three styles, line, solid and two-tone, and works in React, Vue, Svelte, Angular and plain HTML.
        </p>
        <H2 id="available-icons">Available icons</H2>
        <p>
          The set covers {data?.categories.length ?? 'many'} categories, from arrows, files and money to construction, animals and music. <Link to="/icons">Browse them all</Link>.
        </p>
        <IconRow data={data} name="home" />
        <h3 id="one-set-of-rules">One set of rules</h3>
        <p>Every icon is drawn to the same rules: a 24px grid, a 2px round line, chunky shapes that fill the frame and soft, rounded corners. That is why any two Dafyn icons sit well together.</p>
        <H2 id="code-optimization">Code optimization</H2>
        <p>Each icon is its own small module, about 1 kB. Bundlers only include the icons you import, so a page downloads just the icons it shows.</p>
        <H2 id="accessibility">Accessibility</H2>
        <p>Icons are hidden from screen readers by default, since most sit next to a text label. Give an icon a title when it stands alone, and it is read out instead. See <Link to="/docs/accessibility">Accessibility</Link>.</p>
        <H2 id="official-packages">Official packages</H2>
        <p>One package, <code>dafyn</code>, holds everything:</p>
        <Table
          head={['Framework', 'Import from']}
          rows={[
            ['React, Preact', <code key="a">dafyn</code>],
            ['Vue 3', <code key="b">dafyn/vue</code>],
            ['Svelte 4 and 5', <code key="c">dafyn/svelte</code>],
            ['Angular, Solid, Lit, Astro, HTML', <code key="d">dafyn/web/&lt;name&gt;</code>],
            ['Any (markup)', <code key="e">toSvg() from dafyn/web</code>],
            ['Files', <code key="f">dafyn/svg/&lt;style&gt;/&lt;name&gt;.svg</code>],
          ]}
        />
        <H2 id="license">License</H2>
        <p>Dafyn is free to use, but not open source. See <Link to="/docs/license">License</Link>.</p>
      </>
    ),
  },
  {
    group: 'Introduction',
    id: 'installation',
    title: 'Installation',
    body: () => (
      <>
        <p className="lead">Install the <code>dafyn</code> package with your package manager. It works the same with all of them.</p>
        <Install />
        <H2 id="pick-your-framework">Pick your framework</H2>
        <p>Then import from the entry point for your framework. The framework picker in the menu switches every example in these docs.</p>
        <Table
          head={['Framework', 'Import']}
          rows={[
            [<Link key="r" to="/docs/react/getting-started">React</Link>, <code key="r2">import {'{ HomeIcon }'} from 'dafyn'</code>],
            [<Link key="v" to="/docs/vue/getting-started">Vue</Link>, <code key="v2">import {'{ HomeIcon }'} from 'dafyn/vue'</code>],
            [<Link key="s" to="/docs/svelte/getting-started">Svelte</Link>, <code key="s2">import {'{ HomeIcon }'} from 'dafyn/svelte'</code>],
            [<Link key="a" to="/docs/angular/getting-started">Angular</Link>, <code key="a2">import 'dafyn/web/home'</code>],
            [<Link key="w" to="/docs/web/getting-started">Web component</Link>, <code key="w2">import 'dafyn/web/home'</code>],
            [<Link key="g" to="/docs/svg/getting-started">Plain SVG</Link>, <code key="g2">dafyn/svg/line/home.svg</code>],
          ]}
        />
        <H2 id="without-a-build-step">Without a build step</H2>
        <p>Load the web component straight from a CDN:</p>
        <Code>{`<script type="module" src="https://esm.sh/dafyn/web/home"></script>\n\n<dafyn-icon name="home"></dafyn-icon>`}</Code>
      </>
    ),
  },
  {
    group: 'Introduction',
    id: 'styles',
    title: 'The three styles',
    body: ({ data, fw }) => (
      <>
        <p className="lead">Every icon comes in three styles, built from one drawing so they always match.</p>
        <IconRow data={data} name="bell" labels={['line', 'solid', 'duo']} />
        <Table
          head={['Style', 'Value', 'Use it for']}
          rows={[
            ['Line', <code key="l">line</code>, 'The default: pages, buttons, lists.'],
            ['Solid', <code key="s">solid</code>, 'The selected state: the tab or page you are on.'],
            ['Two-tone', <code key="d">duo</code>, 'A softer look: menus, tiles, empty states.'],
          ]}
        />
        <H2 id="choosing-a-style">Choosing a style</H2>
        <Code>{usage(fw, { variant: 'solid' })}</Code>
        <p>A common pattern is line for everything, and solid for the item that is active, like the current tab in a bottom bar.</p>
      </>
    ),
  },
  {
    group: 'Framework',
    id: 'overview',
    framework: true,
    title: (fw) => FRAMEWORKS[fw].label,
    body: ({ fw }) => {
      const intro = {
        react: <>One React component per icon. Each takes <code>variant</code>, <code>size</code> and <code>title</code>, plus any SVG attribute like <code>className</code>. They also work in Preact through <code>preact/compat</code>.</>,
        vue: <>One Vue 3 component per icon, with <code>variant</code>, <code>size</code> and <code>title</code> props. Attributes like <code>class</code> pass through to the SVG.</>,
        svelte: <>One component per icon, for Svelte 4 and Svelte 5. Props: <code>variant</code>, <code>size</code> and <code>title</code>; other attributes pass through.</>,
        angular: <>Angular uses the <code>&lt;dafyn-icon&gt;</code> web component. Import each icon you use once, then write the element in any template.</>,
        web: <>The <code>&lt;dafyn-icon&gt;</code> element works in any framework, Solid, Lit, Astro and plain HTML included. Import each icon you use, or <code>dafyn/web/all</code> for every one.</>,
        svg: <>Every icon is a file: <code>svg/line/&lt;name&gt;.svg</code>, <code>svg/solid/&lt;name&gt;.svg</code> and <code>svg/duo/&lt;name&gt;.svg</code>. Use them as images, inline them, or import them with your bundler.</>,
      }[fw];
      return (
        <>
          <p className="lead">{intro}</p>
          <H2 id="example">Example</H2>
          <Code>{usage(fw, { variant: 'solid', size: 32 })}</Code>
          <H2 id="next">Next</H2>
          <p><Link to={`/docs/${fw}/getting-started`}>Getting started with {FRAMEWORKS[fw].label}</Link></p>
        </>
      );
    },
  },
  {
    group: 'Framework',
    id: 'getting-started',
    framework: true,
    title: (fw) => `Getting started with ${FRAMEWORKS[fw].label}`,
    body: ({ fw }) => (
      <>
        <p className="lead">Install the package, then add an icon.</p>
        <H2 id="install">Install</H2>
        <Install />
        <H2 id="usage">Usage</H2>
        <Code>{usage(fw)}</Code>
        {fw !== 'svg' && (
          <>
            <H2 id="props">{isElement(fw) ? 'Attributes' : 'Props'}</H2>
            <Table
              head={[isElement(fw) ? 'Attribute' : 'Prop', 'Type', 'Default', 'What it does']}
              rows={[
                ...(isElement(fw) ? [[<code key="n">name</code>, 'string', '', <>Which icon, like <code>hard-hat</code>.</>]] : []),
                [<code key="v">variant</code>, <code key="v2">'line' | 'solid' | 'duo'</code>, <code key="v3">line</code>, 'The style.'],
                [<code key="s">size</code>, 'number or string', <code key="s3">24</code>, 'Width and height.'],
                [<code key="t">{isElement(fw) ? 'label' : 'title'}</code>, 'string', '', 'Names the icon for screen readers. Without it the icon is hidden from them.'],
              ]}
            />
          </>
        )}
        {fw === 'angular' && (
          <>
            <H2 id="custom-elements">Allow custom elements</H2>
            <p>Add <code>CUSTOM_ELEMENTS_SCHEMA</code> to the <code>schemas</code> of each component that uses <code>&lt;dafyn-icon&gt;</code>, or of your module.</p>
          </>
        )}
        {fw === 'web' && (
          <>
            <H2 id="as-markup">As markup</H2>
            <p>Need the SVG markup itself, say on a server? Use <code>toSvg</code>:</p>
            <Code>{`import { toSvg } from 'dafyn/web';\nimport hardHat from 'dafyn/web/hard-hat';\n\nconst markup = toSvg(hardHat, { variant: 'solid', size: 32 });`}</Code>
          </>
        )}
        {fw === 'svg' && (
          <>
            <H2 id="inline">Inline</H2>
            <p>Open the file, or copy it from the <Link to="/icons">icon browser</Link>, and paste the SVG into your page. It uses <code>currentColor</code>, so it takes the text colour.</p>
          </>
        )}
      </>
    ),
  },
  {
    group: 'Basics',
    id: 'color',
    title: 'Color',
    body: ({ fw }) => (
      <>
        <p className="lead">Icons take the colour of the text around them (<code>currentColor</code>), so they follow your theme and dark mode with no extra work.</p>
        <H2 id="set-a-colour">Set a colour</H2>
        <Code>{usage(fw, { class: 'text-green-700' })}</Code>
        <p>Any CSS that sets <code>color</code> works: a class, an inline style, or the parent's colour.</p>
        <H2 id="two-tone-colour">Two-tone colour</H2>
        <p>The two-tone style paints its soft fill in the same colour at 18% strength, so it matches whatever colour you choose.</p>
      </>
    ),
  },
  {
    group: 'Basics',
    id: 'sizing',
    title: 'Sizing',
    body: ({ fw }) => (
      <>
        <p className="lead">Icons are drawn on a 24px grid and are 24px by default. Change it with <code>size</code>.</p>
        <Code>{usage(fw, { size: 32 })}</Code>
        <H2 id="with-css">With CSS</H2>
        <p>CSS width and height win over the size attribute, so utility classes like <code>size-5</code> or <code>w-8 h-8</code> work too.</p>
        <H2 id="good-sizes">Good sizes</H2>
        <p>The 2px line looks best at 20, 24, 32 and 48px. Below 16px, details start to blur.</p>
      </>
    ),
  },
  {
    group: 'Basics',
    id: 'variants',
    title: 'Styles',
    body: ({ fw }) => (
      <>
        <p className="lead">Pick a style with <code>variant</code>: <code>line</code> (default), <code>solid</code> or <code>duo</code>.</p>
        <Code>{usage(fw, { variant: 'duo' })}</Code>
        <p>See <Link to="/docs/styles">The three styles</Link> for when to use each.</p>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'typescript',
    title: 'TypeScript',
    body: ({ fw }) => (
      <>
        <p className="lead">Dafyn ships its own types for every entry point. No <code>@types</code> package is needed.</p>
        <Code>
          {{
            react: `import type { DafynIconProps, DafynVariant } from 'dafyn';\n\nconst variant: DafynVariant = 'solid';`,
            vue: `import type { DafynIconProps, DafynVariant } from 'dafyn/vue';`,
            svelte: `import type { DafynIconProps, DafynVariant } from 'dafyn/svelte';`,
            angular: `// <dafyn-icon> is typed on HTMLElementTagNameMap\nconst icon = document.querySelector('dafyn-icon'); // DafynIconElement`,
            web: `import { toSvg, type DafynVariant } from 'dafyn/web';`,
            svg: `// SVG files have no types. icons.json lists every name, category and tag.\nimport icons from 'dafyn/icons.json';`,
          }[fw]}
        </Code>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'accessibility',
    title: 'Accessibility',
    body: ({ fw }) => (
      <>
        <p className="lead">Most icons sit next to a word, so Dafyn hides them from screen readers by default (<code>aria-hidden="true"</code>).</p>
        <H2 id="icon-only-buttons">Icon-only buttons</H2>
        <p>When an icon stands alone, name it. The icon then gets <code>role="img"</code> and a <code>&lt;title&gt;</code>.</p>
        <Code>{usage(fw, { title: 'Settings' }, 'gear', 'GearIcon')}</Code>
        <p>For a button, naming the button itself (<code>aria-label</code>) is usually better than naming the icon.</p>
        <H2 id="colour-contrast">Colour contrast</H2>
        <p>Give icons that carry meaning at least 3:1 contrast with their background.</p>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'global-styling',
    title: 'Global styling',
    body: ({ fw }) => (
      <>
        <p className="lead">Every Dafyn icon is a plain <code>&lt;svg&gt;</code> that takes the text colour, so a little CSS styles them all.</p>
        <Code>{isElement(fw) ? `dafyn-icon {\n  color: #2f7d3a;\n}\n\nbutton dafyn-icon {\n  vertical-align: -0.125em;\n}` : `/* Line icons up with text */\n.icon {\n  vertical-align: -0.125em;\n}`}</Code>
        <p>To change every icon's default size or style, wrap it in your own component that passes the props you want.</p>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'bundle-size',
    title: 'Bundle size',
    body: ({ fw }) => (
      <>
        <p className="lead">Each icon is its own module of about 1 kB, so your bundle holds only the icons you import.</p>
        <H2 id="import-what-you-use">Import what you use</H2>
        <Code>
          {{
            react: `import { HomeIcon, GearIcon } from 'dafyn'; // only these two are bundled`,
            vue: `import { HomeIcon, GearIcon } from 'dafyn/vue';`,
            svelte: `import { HomeIcon, GearIcon } from 'dafyn/svelte';`,
            angular: `import 'dafyn/web/home';\nimport 'dafyn/web/gear';`,
            web: `import 'dafyn/web/home';\nimport 'dafyn/web/gear';\n\n// Every icon, for prototypes only:\nimport 'dafyn/web/all';`,
            svg: `<!-- Each file loads on its own -->\n<img src="/node_modules/dafyn/svg/line/home.svg" alt="">`,
          }[fw]}
        </Code>
        <p>Avoid <code>import * as icons from 'dafyn'</code> in app code: it pulls in every icon.</p>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'dynamic-icons',
    title: 'Dynamic icons',
    body: ({ fw }) => (
      <>
        <p className="lead">When the icon comes from data, like a menu built from a list, keep a small map of the icons you need.</p>
        <Code>
          {{
            react: `import { HomeIcon, GearIcon, UserIcon } from 'dafyn';\n\nconst ICONS = { home: HomeIcon, gear: GearIcon, user: UserIcon };\n\nfunction MenuIcon({ name }) {\n  const Icon = ICONS[name];\n  return <Icon />;\n}`,
            vue: `<script setup>\nimport { HomeIcon, GearIcon } from 'dafyn/vue';\nconst ICONS = { home: HomeIcon, gear: GearIcon };\ndefineProps(['name']);\n</script>\n\n<template>\n  <component :is="ICONS[name]" />\n</template>`,
            svelte: `<script>\n  import { HomeIcon, GearIcon } from 'dafyn/svelte';\n  export let name;\n  const ICONS = { home: HomeIcon, gear: GearIcon };\n</script>\n\n<svelte:component this={ICONS[name]} />`,
            angular: `<!-- The element takes its icon from an attribute -->\n<dafyn-icon [attr.name]="item.icon"></dafyn-icon>`,
            web: `<dafyn-icon name="home"></dafyn-icon>\n<script>\n  document.querySelector('dafyn-icon').setAttribute('name', 'gear');\n</script>`,
            svg: `<img :src="\`/node_modules/dafyn/svg/line/\${name}.svg\`" alt="">`,
          }[fw]}
        </Code>
      </>
    ),
  },
  {
    group: 'Advanced',
    id: 'server-rendering',
    title: 'Server rendering',
    body: () => (
      <>
        <p className="lead">React, Vue and Svelte icons render on the server like any other component, with Next.js, Nuxt, SvelteKit and the rest.</p>
        <p>The <code>&lt;dafyn-icon&gt;</code> element draws itself in the browser. When you need the markup on the server, use <code>toSvg</code>:</p>
        <Code>{`import { toSvg } from 'dafyn/web';\nimport bell from 'dafyn/web/bell';\n\nconst html = toSvg(bell, { variant: 'solid' });`}</Code>
      </>
    ),
  },
  {
    group: 'Resources',
    id: 'license',
    title: 'License',
    body: () => (
      <>
        <p className="lead">Dafyn is free to use, but it is not open source. Here it is in plain words, then the full text.</p>
        <H2 id="in-short">In short</H2>
        <div className="license-cols">
          <div>
            <h3>You may</h3>
            <ul className="license-list is-yes">
              <li>Use the icons in websites, apps, documents and print, personal or commercial.</li>
              <li>Change their size and colour.</li>
              <li>Ship them inside the products you build, client work included.</li>
            </ul>
          </div>
          <div>
            <h3>You may not</h3>
            <ul className="license-list is-no">
              <li>Sell or share Dafyn as an icon pack, font or design kit.</li>
              <li>Publish the icons, or edited versions, as your own.</li>
              <li>Use them to make or train another icon set.</li>
              <li>Use them in a logo or trademark.</li>
            </ul>
          </div>
        </div>

        <H2 id="full-license">Full license</H2>
        <p className="muted">The same text ships with the package as <code>LICENSE.md</code>. If the summary above and this text ever disagree, this text wins.</p>
        <article className="license-text" aria-label="Dafyn Free Use License">
          <h3>Dafyn Free Use License</h3>
          <p>Copyright © 2026 markerspoint. All rights reserved.</p>
          <p>
            Dafyn (“the Icons”) is free to use, but it is <strong>not open source</strong>. The Icons stay the property of
            the copyright holder. This license lets you use them; it does not give them to you.
          </p>
          <h4>You may, free of charge</h4>
          <ul>
            <li>Use the Icons in your own websites, apps, software, documents, presentations and printed material, for personal or commercial work.</li>
            <li>Change an icon’s size and colour to fit your design.</li>
            <li>Include the Icons in a product you build (for example, bundled inside your app), as long as people can’t pull them back out of your product and use them as an icon set of their own.</li>
          </ul>
          <h4>You may not</h4>
          <ul>
            <li>Sell, sublicense or redistribute the Icons on their own, or as part of an icon pack, font, template kit, design asset bundle or similar product, whether paid or free.</li>
            <li>Publish the Icons, or edited versions of them, as your own icon set or claim you drew them.</li>
            <li>Use the Icons, or edited versions of them, to make or train another icon set.</li>
            <li>Use the Icons in a logo or trademark.</li>
            <li>Remove this license, or the copyright notice, from copies of the files.</li>
          </ul>
          <h4>Sharing</h4>
          <p>Share Dafyn by pointing people to its official source (dafyn.markiandelacruz.com or its GitHub page). Don’t put copies of the files up for download elsewhere.</p>
          <h4>No warranty</h4>
          <p>The Icons are provided “as is”, without any warranty. The copyright holder is not liable for any claim or damage arising from their use.</p>
          <h4>Anything else</h4>
          <p>Any use not allowed above needs written permission from the copyright holder. Ask through the Dafyn GitHub page.</p>
          <p>If you break these terms, your right to use the Icons ends.</p>
        </article>
      </>
    ),
  },
  {
    group: 'Resources',
    id: 'design-rules',
    title: 'Design rules',
    body: () => (
      <>
        <p className="lead">Every Dafyn icon follows the same rules, so the set reads as one.</p>
        <ul>
          <li>A 24px grid, drawn inside 2 to 22.</li>
          <li>A 2px line with round ends and corners.</li>
          <li>Chunky shapes that fill the frame, never small shapes floating in the middle.</li>
          <li>Soft corners: rounded squares over circles where a container is needed.</li>
          <li>At most three or four details inside an icon.</li>
        </ul>
        <p>The full rules are in <Link to="https://github.com/markerspoint/Dafyn/blob/main/STYLE.md">STYLE.md</Link>.</p>
      </>
    ),
  },
  {
    group: 'Resources',
    id: 'request-an-icon',
    title: 'Request an icon',
    body: () => (
      <>
        <p className="lead">Missing an icon? Ask for it.</p>
        <p>Open an issue on <Link to="https://github.com/markerspoint/Dafyn/issues">GitHub</Link> with the icon you need and where you would use it.</p>
      </>
    ),
  },
];
