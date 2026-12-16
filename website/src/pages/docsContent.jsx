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
    case 'android': {
      const imports = ['androidx.compose.material3.Icon', 'androidx.compose.ui.res.painterResource', 'com.markiandelacruz.dafyn.R'];
      const args = [`painter = painterResource(R.drawable.dafyn_${name.replace(/-/g, '_')}_${props.variant ?? 'line'})`, `contentDescription = ${props.title ? `"${props.title}"` : 'null'}`];
      if (props.size) {
        args.push(`modifier = Modifier.size(${props.size}.dp)`);
        imports.push('androidx.compose.foundation.layout.size', 'androidx.compose.ui.Modifier', 'androidx.compose.ui.unit.dp');
      }
      if (props.class) {
        args.push('tint = MaterialTheme.colorScheme.primary');
        imports.push('androidx.compose.material3.MaterialTheme');
      }
      return `${imports.sort().map((i) => `import ${i}`).join('\n')}\n\n@Composable\nfun Example() {\n    Icon(\n${args.map((a) => `        ${a},`).join('\n')}\n    )\n}`;
    }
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
const IconRow = ({ data, name, labels = ['Line', 'Solid', 'Two-tone', 'Colour', 'Tonal'] }) => (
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

/** A prompt a coding agent can follow to use Dafyn in the framework picked. */
function agentPrompt(fw) {
  const how = {
    react: `Import each icon as a component from 'dafyn', e.g. import { HomeIcon } from 'dafyn'; then <HomeIcon />.`,
    vue: `Import each icon as a component from 'dafyn/vue' in <script setup>, e.g. import { HomeIcon } from 'dafyn/vue'; then <HomeIcon />.`,
    svelte: `Import each icon as a component from 'dafyn/svelte', e.g. import { HomeIcon } from 'dafyn/svelte'; then <HomeIcon />.`,
    angular: `Use the <dafyn-icon name="home"> web component. Import each icon used once in src/main.ts (import 'dafyn/web/home';) and add CUSTOM_ELEMENTS_SCHEMA to every component that uses the element. Bind with [attr.name].`,
    web: `Use the <dafyn-icon name="home"> web component. Import each icon used once in the entry file (import 'dafyn/web/home';). Never import 'dafyn/web/all' in production code.`,
    svg: `Use the SVG files in node_modules/dafyn/svg/<style>/<name>.svg (style is line, solid, duo, color or tonal). Inline the SVG when it must take the text colour; an <img> cannot.`,
    android: `Add the dependency implementation("com.github.markerspoint:Dafyn:v0.4.0") with maven("https://jitpack.io") in settings.gradle.kts. Each icon is a vector drawable R.drawable.dafyn_<name>_<style> (dashes become underscores; style is line, solid, duo, color or tonal), with R imported from com.markiandelacruz.dafyn. In Compose use Icon(painterResource(...), contentDescription); in XML use @drawable/....`,
  }[fw];
  const props = fw === 'svg' || fw === 'android' ? '' : isElement(fw)
    ? `\n- Attributes: variant="line" | "solid" | "duo" | "color" | "tonal" (default line), size (default 24), label="..." for icons that stand alone.`
    : `\n- Props: variant="line" | "solid" | "duo" | "color" | "tonal" (default line), size={24}, title="..." for icons that stand alone. Other props go onto the <svg>.`;
  return `Use the Dafyn icon library (npm package "dafyn") for every icon in this ${FRAMEWORKS[fw].label} project.

- If it is not installed, install it with the project's package manager.
- ${how}
- Before using an icon, look it up in ${fw === 'android' ? 'https://raw.githubusercontent.com/markerspoint/Dafyn/main/icons.json' : 'node_modules/dafyn/icons.json'} (fields: name, component, category, tags). Only use names that exist there; search the tags to find the closest match. Never invent icon names.${props}
- Use line by default and solid for the active or selected state.
- ${fw === 'android' ? 'Icons take the tint: in Compose they follow LocalContentColor, or pass tint. Never edit the drawables.' : 'Icons use currentColor: set the colour with CSS color on the icon or its parent, never fill.'}
- ${fw === 'android' ? 'Pass contentDescription = null for icons next to text, and a description for icons that stand alone.' : 'Icons are hidden from screen readers by default. For an icon-only button, put aria-label on the button.'}
- Import only the icons you use; do not import the whole library.
- Do not add another icon library, and replace icons from other libraries with their Dafyn match when you touch that code.

Docs: https://dafyn.markiandelacruz.com/docs/${fw}/getting-started`;
}

/** Where each AI coding tool reads project rules from. */
const AGENT_FILES = [
  ['Claude Code', 'CLAUDE.md', 'Read at the start of every session. A skill (below) is the lighter option.'],
  ['Cursor', '.cursor/rules/dafyn.mdc', 'Needs the header shown below.'],
  ['GitHub Copilot (VS Code, JetBrains)', '.github/copilot-instructions.md', 'Used by Copilot Chat and the coding agent.'],
  ['Windsurf', '.windsurf/rules/dafyn.md', 'Set the activation to Always On in the rule settings.'],
  ['OpenAI Codex', 'AGENTS.md', 'Also read by Jules, Amp, Zed and many others.'],
  ['Gemini CLI', 'GEMINI.md', ''],
  ['Cline', '.clinerules/dafyn.md', ''],
];

/** The same instructions as a skill file. */
function agentSkill(fw) {
  return `---
name: dafyn-icons
description: Add, find or replace icons in this ${FRAMEWORKS[fw].label} project with the Dafyn icon library. Use whenever a task involves an icon, an icon button, or swapping icons from another library.
---

# Dafyn icons

${agentPrompt(fw)}

## Finding an icon

1. Search ${fw === 'android' ? 'https://raw.githubusercontent.com/markerspoint/Dafyn/main/icons.json' : 'node_modules/dafyn/icons.json'} for the word you need in "name" and "tags", e.g. "invoice" or "settings".
2. Pick the closest match. If none fits, say so and suggest the nearest one instead of inventing a name.
3. Use the "component" field for the component name (React, Vue, Svelte) or "name" for the element and SVG files.

## Checklist before you finish

- Every icon used exists in icons.json.
- Only the icons used are imported.
- Icon-only buttons have an aria-label.
- No other icon library was added.`;
}

/** Step-by-step setup, one entry per framework, for the Getting started page. */
const SETUP = {
  react: {
    lead: 'Add Dafyn icons to a React app in three steps. Works with Vite, Next.js, Remix, Gatsby and anything else that runs React 18 or later.',
    needs: ['React 18 or later (React 19 works too).', 'Any bundler: Vite, Next.js, webpack, Parcel, esbuild.', 'TypeScript is optional; types ship in the package.'],
    setupTitle: 'Nothing to configure',
    setup: <p>There is no provider, plugin or CSS file to add. Each icon is an ordinary React component that renders an <code>&lt;svg&gt;</code>, so you import it where you need it.</p>,
    usageIntro: <p>Import the icon from <code>dafyn</code> and render it like any component:</p>,
    extra: (
      <>
        <H2 id="nextjs">Next.js</H2>
        <p>Icons work in both Server and Client Components, in the App Router and the Pages Router. No <code>'use client'</code> is needed just for an icon.</p>
        <Code>{`// app/page.tsx\nimport { HomeIcon } from 'dafyn';\n\nexport default function Page() {\n  return (\n    <a href="/">\n      <HomeIcon size={20} /> Home\n    </a>\n  );\n}`}</Code>
        <H2 id="preact">Preact</H2>
        <p>Alias <code>react</code> to <code>preact/compat</code> in your bundler, as you would for any React library, then import from <code>dafyn</code> as above.</p>
      </>
    ),
    trouble: [
      [<>Cannot find module <code>'dafyn'</code></>, 'Run the install command again in the folder that has your package.json, then restart the dev server.'],
      [<>Icon does not exist</>, <>Check the name in the <Link key="l" to="/icons">icon browser</Link>. Names are PascalCase plus <code>Icon</code>: <code>arrow-left</code> is <code>ArrowLeftIcon</code>.</>],
      ['Icon is the wrong colour', <>Icons use <code>currentColor</code>. Set <code>color</code> on the icon or a parent, not <code>fill</code>.</>],
    ],
  },
  vue: {
    lead: 'Add Dafyn icons to a Vue 3 app in three steps. Works with Vite, Nuxt 3 and the Vue CLI.',
    needs: ['Vue 3.3 or later.', 'Single-file components (.vue) or render functions.', 'TypeScript is optional; types ship in the package.'],
    setupTitle: 'Nothing to configure',
    setup: <p>There is no plugin to <code>app.use()</code>. Each icon is a Vue component you import where you need it, so only the icons you use end up in your bundle.</p>,
    usageIntro: <p>Import the icon from <code>dafyn/vue</code> in <code>&lt;script setup&gt;</code> and use it in the template:</p>,
    extra: (
      <>
        <H2 id="nuxt">Nuxt</H2>
        <p>Import icons in your components the same way. They render on the server and hydrate with no extra module.</p>
        <Code>{`<!-- pages/index.vue -->\n<script setup>\nimport { HomeIcon } from 'dafyn/vue';\n</script>\n\n<template>\n  <NuxtLink to="/"><HomeIcon :size="20" /> Home</NuxtLink>\n</template>`}</Code>
        <H2 id="global">Register globally (optional)</H2>
        <p>If you use a few icons everywhere, register them once in <code>main.js</code>:</p>
        <Code>{`import { createApp } from 'vue';\nimport { HomeIcon, GearIcon } from 'dafyn/vue';\nimport App from './App.vue';\n\ncreateApp(App)\n  .component('HomeIcon', HomeIcon)\n  .component('GearIcon', GearIcon)\n  .mount('#app');`}</Code>
      </>
    ),
    trouble: [
      [<>Cannot find module <code>'dafyn/vue'</code></>, 'Run the install command again, then restart the dev server.'],
      ['Size is ignored', <>Bind numbers with a colon: <code>:size="32"</code>. Without it Vue passes the string, which also works, but a typo will not be caught.</>],
      ['Icon is the wrong colour', <>Icons use <code>currentColor</code>. Set <code>color</code> on the icon or a parent.</>],
    ],
  },
  svelte: {
    lead: 'Add Dafyn icons to a Svelte app in three steps. Works with SvelteKit and Vite, in Svelte 4 and Svelte 5.',
    needs: ['Svelte 4 or 5.', <>A Svelte-aware bundler: SvelteKit, or Vite with <code>@sveltejs/vite-plugin-svelte</code>. The icons ship as <code>.svelte</code> files and are compiled with your app.</>, 'TypeScript is optional; types ship in the package.'],
    setupTitle: 'Nothing to configure',
    setup: <p>SvelteKit and the Vite Svelte template already compile <code>.svelte</code> files from <code>node_modules</code>, so there is nothing to add.</p>,
    usageIntro: <p>Import the icon from <code>dafyn/svelte</code> and use it in your markup:</p>,
    extra: (
      <>
        <H2 id="sveltekit">SvelteKit</H2>
        <p>Icons render on the server and hydrate like your own components.</p>
        <Code>{`<!-- src/routes/+page.svelte -->\n<script>\n  import { HomeIcon } from 'dafyn/svelte';\n</script>\n\n<a href="/"><HomeIcon size={20} /> Home</a>`}</Code>
      </>
    ),
    trouble: [
      [<>Unexpected token, or a <code>.svelte</code> file is not compiled</>, <>Your bundler is not running the Svelte plugin on <code>node_modules</code>. Use SvelteKit or <code>@sveltejs/vite-plugin-svelte</code>.</>],
      [<>Cannot find module <code>'dafyn/svelte'</code></>, 'Run the install command again, then restart the dev server.'],
      ['Icon is the wrong colour', <>Icons use <code>currentColor</code>. Set <code>color</code> on the icon or a parent.</>],
    ],
  },
  angular: {
    lead: 'Angular uses the <dafyn-icon> web component. Install the package, register the icons you use, and allow custom elements.',
    needs: ['Angular 14 or later (standalone components or NgModules).', 'TypeScript, as in every Angular project.'],
    setupTitle: 'Register icons and allow the element',
    setup: (
      <>
        <p>First, import each icon you use once, in <code>src/main.ts</code>. Importing an icon registers it with the <code>&lt;dafyn-icon&gt;</code> element:</p>
        <Code>{`// src/main.ts\nimport 'dafyn/web/hard-hat';\nimport 'dafyn/web/home';\n\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { AppComponent } from './app/app.component';\n\nbootstrapApplication(AppComponent);`}</Code>
        <p>Then tell Angular that <code>&lt;dafyn-icon&gt;</code> is a custom element, by adding <code>CUSTOM_ELEMENTS_SCHEMA</code> to each standalone component that uses it:</p>
        <Code>{`import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';\n\n@Component({\n  selector: 'app-root',\n  standalone: true,\n  schemas: [CUSTOM_ELEMENTS_SCHEMA],\n  templateUrl: './app.component.html',\n})\nexport class AppComponent {}`}</Code>
        <p>Using NgModules? Add <code>schemas: [CUSTOM_ELEMENTS_SCHEMA]</code> to the module instead.</p>
      </>
    ),
    usageIntro: <p>Now write the element in any template:</p>,
    extra: (
      <>
        <H2 id="binding">Binding values</H2>
        <p>Bind attributes with <code>[attr.…]</code>, since they are attributes, not inputs:</p>
        <Code>{`<dafyn-icon [attr.name]="item.icon" [attr.variant]="active ? 'solid' : 'line'"></dafyn-icon>`}</Code>
      </>
    ),
    trouble: [
      [<><code>'dafyn-icon' is not a known element</code></>, <>Add <code>CUSTOM_ELEMENTS_SCHEMA</code> to the component or module that uses it.</>],
      ['The element is empty', <>That icon was not imported. Add <code>import 'dafyn/web/&lt;name&gt;'</code> to <code>main.ts</code>.</>],
      ['Icon is the wrong colour', <>Icons use <code>currentColor</code>. Set <code>color</code> on the element or a parent.</>],
    ],
  },
  web: {
    lead: 'The <dafyn-icon> element works anywhere HTML does: plain pages, Solid, Lit, Astro, Qwik, and with or without a build step.',
    needs: ['Any modern browser (custom elements are supported everywhere).', 'A bundler like Vite, or no build at all with a CDN.'],
    setupTitle: 'Register the icons you use',
    setup: (
      <>
        <p>Importing an icon registers the <code>&lt;dafyn-icon&gt;</code> element and that icon. Do it once, in your entry file:</p>
        <Code>{`// main.js\nimport 'dafyn/web/hard-hat';\nimport 'dafyn/web/home';`}</Code>
        <p>Prototyping and want them all? <code>import 'dafyn/web/all'</code> registers every icon, at the cost of a much bigger download.</p>
        <p>No build step? Load icons straight from a CDN:</p>
        <Code>{`<script type="module" src="https://esm.sh/dafyn/web/hard-hat"></script>`}</Code>
      </>
    ),
    usageIntro: <p>Then write the element in your HTML:</p>,
    extra: (
      <>
        <H2 id="as-markup">As markup</H2>
        <p>Need the SVG markup itself, say on a server? Use <code>toSvg</code>:</p>
        <Code>{`import { toSvg } from 'dafyn/web';\nimport hardHat from 'dafyn/web/hard-hat';\n\nconst markup = toSvg(hardHat, { variant: 'solid', size: 32 });`}</Code>
      </>
    ),
    trouble: [
      ['The element is empty', <>That icon was not imported. Add <code>import 'dafyn/web/&lt;name&gt;'</code>, or check the name in the <Link key="l" to="/icons">icon browser</Link>.</>],
      ['Nothing shows on a server-rendered page', <>The element draws itself in the browser. Use <code>toSvg</code> for markup on the server.</>],
      ['Icon is the wrong colour', <>Icons use <code>currentColor</code>. Set <code>color</code> on the element or a parent.</>],
    ],
  },
  android: {
    lead: 'Add Dafyn icons to a native Android app in three steps. Every icon is a vector drawable, so it works in Jetpack Compose and in XML layouts, from Kotlin or Java.',
    needs: ['Android 5.0 (API 21) or later.', 'Android Gradle Plugin 8 or later, with Kotlin DSL (build.gradle.kts) or Groovy.', 'Jetpack Compose (Material 3) or classic Views. Both work.'],
    install: (
      <>
        <p>The library comes from JitPack, built straight from the Dafyn repository. First add JitPack to the repositories in <code>settings.gradle.kts</code>:</p>
        <Code>{`dependencyResolutionManagement {\n    repositories {\n        google()\n        mavenCentral()\n        maven("https://jitpack.io")\n    }\n}`}</Code>
        <p>Then add the library to your app module's <code>build.gradle.kts</code> and sync Gradle:</p>
        <Code>{`dependencies {\n    implementation("com.github.markerspoint:Dafyn:v0.4.0")\n}`}</Code>
        <p>Using Groovy? The same lines are <code>maven {'{'} url 'https://jitpack.io' {'}'}</code> and <code>implementation 'com.github.markerspoint:Dafyn:v0.4.0'</code>.</p>
      </>
    ),
    setupTitle: 'Find your icon',
    setup: (
      <>
        <p>Every icon comes as three drawables, one per style. Take the name from the <Link to="/icons">icon browser</Link>, change dashes to underscores, and add the style:</p>
        <Table
          head={['Icon', 'Line', 'Solid', 'Two-tone']}
          rows={[[<code key="n">hard-hat</code>, <code key="l">dafyn_hard_hat_line</code>, <code key="s">dafyn_hard_hat_solid</code>, <code key="d">dafyn_hard_hat_duo</code>]]}
        />
        <p>They live in the library's <code>R</code> class: <code>import com.markiandelacruz.dafyn.R</code>. If your app module already imports its own <code>R</code>, refer to the library's as <code>com.markiandelacruz.dafyn.R.drawable.dafyn_hard_hat_line</code>, or import it under another name: <code>import com.markiandelacruz.dafyn.R as DafynR</code>.</p>
      </>
    ),
    usageIntro: <p>In Jetpack Compose, pass the drawable to Material's <code>Icon</code>:</p>,
    extra: (
      <>
        <H2 id="views">In XML layouts</H2>
        <p>Use the drawable like any other. Set the colour with <code>app:tint</code>:</p>
        <Code>{`<ImageView\n    android:layout_width="24dp"\n    android:layout_height="24dp"\n    android:src="@drawable/dafyn_hard_hat_line"\n    app:tint="?attr/colorPrimary"\n    android:contentDescription="@null" />`}</Code>
        <p>In buttons and menus:</p>
        <Code>{`<!-- res/menu/bottom_nav.xml -->\n<item\n    android:id="@+id/home"\n    android:icon="@drawable/dafyn_home_line"\n    android:title="@string/home" />\n\n<!-- Material button -->\n<com.google.android.material.button.MaterialButton\n    app:icon="@drawable/dafyn_gear_line"\n    android:text="@string/settings" />`}</Code>
        <H2 id="colour-size">Colour and size</H2>
        <Table
          head={['', 'Compose', 'XML']}
          rows={[
            ['Colour', <>Follows <code>LocalContentColor</code>; pass <code>tint</code> to change it</>, <><code>app:tint</code>, or the theme's <code>colorControlNormal</code> by default</>],
            ['Size', <><code>Modifier.size(32.dp)</code>; 24dp by default</>, <><code>layout_width</code> and <code>layout_height</code></>],
            ['Style', <>Pick the <code>_line</code>, <code>_solid</code> or <code>_duo</code> drawable</>, 'Same'],
          ]}
        />
        <H2 id="selected-state">Line for the rest, solid for the selected tab</H2>
        <Code>{`NavigationBarItem(\n    selected = selected,\n    onClick = onClick,\n    icon = {\n        Icon(\n            painterResource(if (selected) R.drawable.dafyn_home_solid else R.drawable.dafyn_home_line),\n            contentDescription = null,\n        )\n    },\n    label = { Text("Home") },\n)`}</Code>
        <H2 id="accessibility">Accessibility</H2>
        <p>When an icon sits next to text, pass <code>contentDescription = null</code> so screen readers do not read it twice. When it stands alone, like an icon button, describe what it does: <code>contentDescription = "Settings"</code>.</p>
      </>
    ),
    trouble: [
      [<>Could not find <code>com.github.markerspoint:Dafyn</code></>, <>JitPack is missing from <code>settings.gradle.kts</code>, or Gradle has not synced. Add <code>maven("https://jitpack.io")</code> and sync again.</>],
      [<>Unresolved reference <code>dafyn_…</code></>, <>You are using your app's own <code>R</code>. Import <code>com.markiandelacruz.dafyn.R</code>, or use its full name.</>],
      ['Icon is the wrong colour', <>Compose's <code>Icon</code> tints with <code>LocalContentColor</code>; pass <code>tint</code>. To keep the drawable's own colour, use <code>Image</code> instead.</>],
      ['The app got bigger', <>Turn on <code>isShrinkResources = true</code> for release builds; unused icons are then removed.</>],
    ],
  },
  svg: {
    lead: 'Every icon is also a plain SVG file. Use them as images, inline them, or import them with your bundler. No JavaScript needed.',
    needs: ['Nothing but a browser. A bundler helps but is optional.'],
    setupTitle: 'Find the files',
    setup: (
      <>
        <p>The files live in <code>node_modules/dafyn/svg</code>, one folder per style:</p>
        <Code>{`node_modules/dafyn/svg/\n  line/hard-hat.svg\n  solid/hard-hat.svg\n  duo/hard-hat.svg`}</Code>
        <p>With a bundler like Vite you can import a file to get its URL, or add <code>?raw</code> to get the markup:</p>
        <Code>{`import hardHatUrl from 'dafyn/svg/line/hard-hat.svg';\nimport hardHatSvg from 'dafyn/svg/line/hard-hat.svg?raw';`}</Code>
      </>
    ),
    usageIntro: <p>The simplest way is an image tag:</p>,
    extra: (
      <>
        <H2 id="inline">Inline</H2>
        <p>An <code>&lt;img&gt;</code> cannot take the text colour. To colour an icon with CSS, paste the SVG into your page instead: copy it from the <Link to="/icons">icon browser</Link> or open the file. It uses <code>currentColor</code>, so it takes the text colour.</p>
      </>
    ),
    trouble: [
      ['Image is broken', <>Check the path and the style folder: <code>svg/line/</code>, <code>svg/solid/</code> or <code>svg/duo/</code>. Most servers do not serve <code>node_modules</code>, so copy the files to your public folder if needed.</>],
      ['Colour does not change', <>Icons in <code>&lt;img&gt;</code> are always black. Inline the SVG to colour it.</>],
    ],
  },
};

/** Every docs page. A framework page is rewritten for the framework picked. */
export const PAGES = [
  {
    group: 'Introduction',
    id: 'what-is-dafyn',
    title: 'What is Dafyn?',
    body: ({ data }) => (
      <>
        <p className="lead">
          Dafyn is a set of {data ? data.icons.length.toLocaleString() : ''} hand-drawn SVG icons. Every icon comes in five styles, line, solid, two-tone, colour and tonal, and works in React, Vue, Svelte, Angular, plain HTML, Android and Flutter.
        </p>
        <H2 id="available-icons">Available icons</H2>
        <p>
          The set covers {data?.categories.length ?? 'many'} categories, from arrows, files and money to construction, animals and music. <Link to="/icons">Browse them all</Link>.
        </p>
        <IconRow data={data} name="home" />
        <h3 id="one-set-of-rules">One set of rules</h3>
        <p>Every icon is drawn to the same rules: a 24px grid, a 1.5px round line, chunky shapes that fill the frame and soft, rounded corners. That is why any two Dafyn icons sit well together.</p>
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
        <p>Dafyn is free and open source under the MIT License. See <Link to="/docs/license">License</Link>.</p>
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
        <p>Building a native mobile app? See <Link to="/docs/mobile">Android and Flutter</Link>.</p>
        <H2 id="without-a-build-step">Without a build step</H2>
        <p>Load the web component straight from a CDN:</p>
        <Code>{`<script type="module" src="https://esm.sh/dafyn/web/home"></script>\n\n<dafyn-icon name="home"></dafyn-icon>`}</Code>
      </>
    ),
  },
  {
    group: 'Introduction',
    id: 'mobile',
    title: 'Android and Flutter',
    body: () => (
      <>
        <p className="lead">Dafyn works in native mobile apps too: vector drawables for Android (Kotlin, Jetpack Compose and Views) and icon fonts for Flutter. Same icons, same five styles.</p>

        <H2 id="android">Android</H2>
        <p>Needs Android 5.0 (API 21) or later. The library comes from JitPack, built straight from the Dafyn repository.</p>
        <p><strong>1. Add JitPack</strong> to the repositories in <code>settings.gradle.kts</code>:</p>
        <Code>{`dependencyResolutionManagement {\n    repositories {\n        google()\n        mavenCentral()\n        maven("https://jitpack.io")\n    }\n}`}</Code>
        <p><strong>2. Add the library</strong> to your app's <code>build.gradle.kts</code>. Use a release tag from the repository as the version:</p>
        <Code>{`dependencies {\n    implementation("com.github.markerspoint:Dafyn:v0.4.0")\n}`}</Code>
        <p><strong>3. Use an icon.</strong> Every icon is a drawable named <code>dafyn_&lt;name&gt;_&lt;style&gt;</code>, with dashes turned into underscores: <code>hard-hat</code> in solid is <code>dafyn_hard_hat_solid</code>.</p>
        <p>In Jetpack Compose:</p>
        <Code>{`import androidx.compose.material3.Icon\nimport androidx.compose.ui.res.painterResource\nimport com.markiandelacruz.dafyn.R\n\n@Composable\nfun SettingsButton(onClick: () -> Unit) {\n    IconButton(onClick = onClick) {\n        Icon(\n            painter = painterResource(R.drawable.dafyn_gear_line),\n            contentDescription = "Settings",\n        )\n    }\n}`}</Code>
        <p>In XML layouts:</p>
        <Code>{`<ImageView\n    android:layout_width="24dp"\n    android:layout_height="24dp"\n    android:src="@drawable/dafyn_gear_line"\n    android:contentDescription="@string/settings" />`}</Code>
        <H2 id="android-colour">Colour and size on Android</H2>
        <p>Compose's <code>Icon</code> tints with <code>LocalContentColor</code>, so icons follow your theme; pass <code>tint</code> to change it and <code>Modifier.size(32.dp)</code> to resize. In Views the drawables tint with <code>colorControlNormal</code>; set <code>app:tint</code> on an <code>ImageView</code> to change it. Unused drawables are removed from release builds when <code>isShrinkResources = true</code>.</p>

        <H2 id="flutter">Flutter</H2>
        <p>Needs Flutter 3.27 or later. There are no other dependencies.</p>
        <p><strong>1. Add the package</strong> to <code>pubspec.yaml</code>:</p>
        <Code>{`dependencies:\n  dafyn:\n    git:\n      url: https://github.com/markerspoint/Dafyn.git\n      path: flutter`}</Code>
        <p>Then run <code>flutter pub get</code>.</p>
        <p><strong>2. Use an icon.</strong> Icon names are camelCase: <code>hard-hat</code> is <code>DafynIcons.hardHat</code>.</p>
        <Code>{`import 'package:dafyn/dafyn.dart';\n\nDafynIcon(DafynIcons.hardHat)                                  // line\nDafynIcon(DafynIcons.hardHat, variant: DafynVariant.solid)     // solid\nDafynIcon(DafynIcons.hardHat, variant: DafynVariant.duo, size: 32, color: Colors.teal)`}</Code>
        <H2 id="flutter-details">Colour, size and accessibility in Flutter</H2>
        <p><code>DafynIcon</code> works like Flutter's own <code>Icon</code>: it takes its colour and size from <code>IconTheme</code> unless you pass them. Icons are hidden from screen readers by default; pass <code>semanticLabel</code> when an icon stands alone. Release builds keep only the icons you use, as with Material icons.</p>
        <Table
          head={['Problem', 'Fix']}
          rows={[
            ['A name is not found', <>Names are camelCase. A name that is a Dart keyword or starts with a digit gets an <code>i</code> in front: <code>DafynIcons.iSwitch</code>.</>],
            ['Release build fails on icon tree shaking', <>Use the <code>DafynIcons</code> constants directly, not icons built at runtime.</>],
          ]}
        />
      </>
    ),
  },
  {
    group: 'Introduction',
    id: 'ai-agents',
    title: 'Use with AI agents',
    body: ({ fw }) => (
      <>
        <p className="lead">Building with Claude Code, Cursor, Copilot or another coding agent? Paste this prompt and it will use Dafyn the right way, for {FRAMEWORKS[fw].label}. Switch the framework in the menu to change it.</p>
        <H2 id="the-prompt">The prompt</H2>
        <Code wrap>{agentPrompt(fw)}</Code>
        <H2 id="ai-ides">Add it to your AI IDE</H2>
        <p>Pasting the prompt works for one chat. To make every session follow it, save it as a rules file in your project. Each tool reads its own file:</p>
        <Table
          head={['Tool', 'File', 'Notes']}
          rows={AGENT_FILES.map(([tool, file, note]) => [tool, <code key={file}>{file}</code>, note])}
        />
        <p>Steps for any of them:</p>
        <ol>
          <li>Create the file at the root of your project (make the folders if they do not exist).</li>
          <li>Paste the prompt above into it. For Cursor, start with the header shown below.</li>
          <li>Commit it, so your whole team and every new chat gets the same rules.</li>
          <li>Start a new chat. Rules are read when a session starts.</li>
        </ol>
        <p>Cursor rules need a short header so they always apply:</p>
        <Code>{`---\ndescription: Use the Dafyn icon library for icons\nalwaysApply: true\n---\n\n(paste the prompt here)`}</Code>
        <H2 id="skill">As a skill</H2>
        <p>A skill is better than a rules file when you only want the instructions loaded while the agent works on icons. Claude Code, Claude.ai and other tools that support Agent Skills read a <code>SKILL.md</code> file with a name and a description; the agent loads the rest when a task matches the description.</p>
        <p>Save this as <code>.claude/skills/dafyn/SKILL.md</code> in your project, or <code>~/.claude/skills/dafyn/SKILL.md</code> to use it in every project:</p>
        <Code wrap>{agentSkill(fw)}</Code>
        <p>On Claude.ai, put the file in a folder named <code>dafyn</code>, zip the folder, and upload it under Settings, Capabilities, Skills. Then ask for icons as usual; you will see the agent load the Dafyn skill.</p>
        <H2 id="quick-asks">Quick asks</H2>
        <p>Once it knows Dafyn, short requests work:</p>
        <ul>
          <li>“Add a settings icon to the gear button in the header.”</li>
          <li>“Swap every icon in the sidebar for its Dafyn match.”</li>
          <li>“Use the solid style for the active tab and line for the rest.”</li>
          <li>“Find a Dafyn icon for ‘invoice’ and put it next to the Billing link.”</li>
        </ul>
        <H2 id="why-it-works">Why it works</H2>
        <p>The package ships <code>icons.json</code>, a list of every icon with its name, component, category and search tags. The prompt tells your agent to look names up there, so it never invents an icon that does not exist.</p>
      </>
    ),
  },
  {
    group: 'Introduction',
    id: 'styles',
    title: 'The five styles',
    body: ({ data, fw }) => (
      <>
        <p className="lead">Every icon comes in five styles, built from one drawing so they always match.</p>
        <IconRow data={data} name="bell" labels={['line', 'solid', 'duo', 'color', 'tonal']} />
        <Table
          head={['Style', 'Value', 'Use it for']}
          rows={[
            ['Line', <code key="l">line</code>, 'The default: pages, buttons, lists.'],
            ['Solid', <code key="s">solid</code>, 'The selected state: the tab or page you are on.'],
            ['Two-tone', <code key="d">duo</code>, 'A softer look: menus, tiles, empty states.'],
            ['Tonal', <code key="t">tonal</code>, 'Soft and in one colour: the shape at 35% of the text colour, its details full. Tiles, cards, empty states.'],
            ['Colour', <code key="c">color</code>, <>Full colour, each icon in its own hue: feature lists, tiles, onboarding. It ignores the text colour; see <Link to="/docs/multicolor">Multicolor</Link>.</>],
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
        android: <>Every icon is an Android vector drawable, for Jetpack Compose and Views, in Kotlin or Java. Three per icon: <code>dafyn_&lt;name&gt;_line</code>, <code>_solid</code> and <code>_duo</code>.</>,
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
    body: ({ fw }) => {
      const s = SETUP[fw];
      return (
        <>
          <p className="lead">{s.lead}</p>
          <H2 id="requirements">Requirements</H2>
          <ul>{s.needs.map((n, i) => <li key={i}>{n}</li>)}</ul>
          <H2 id="install">1. Install</H2>
          {s.install ?? (
            <>
              <p>Run this in your project folder (the one with <code>package.json</code>):</p>
              <Install />
            </>
          )}
          {fw === 'svg' && <p>No npm? Copy the files you need from the <Link to="/icons">icon browser</Link> instead and skip to step 3.</p>}
          <H2 id="set-up">2. {s.setupTitle}</H2>
          {s.setup}
          <H2 id="usage">3. Add your first icon</H2>
          {s.usageIntro}
          <Code>{usage(fw)}</Code>
          <p>{fw === 'android' ? 'Run the app' : 'Start your dev server'} and you should see a hard hat. Icon names come from the <Link to="/icons">icon browser</Link>{fw === 'react' || fw === 'vue' || fw === 'svelte' ? <>: <code>hard-hat</code> becomes <code>HardHatIcon</code></> : null}.</p>
          {fw !== 'svg' && fw !== 'android' && (
            <>
              <H2 id="props">4. {isElement(fw) ? 'Attributes' : 'Props'}</H2>
              <Table
                head={[isElement(fw) ? 'Attribute' : 'Prop', 'Type', 'Default', 'What it does']}
                rows={[
                  ...(isElement(fw) ? [[<code key="n">name</code>, 'string', '', <>Which icon, like <code>hard-hat</code>.</>]] : []),
                  [<code key="v">variant</code>, <code key="v2">'line' | 'solid' | 'duo' | 'color' | 'tonal'</code>, <code key="v3">line</code>, 'The style.'],
                  [<code key="s">size</code>, 'number or string', <code key="s3">24</code>, 'Width and height.'],
                  [<code key="t">{isElement(fw) ? 'label' : 'title'}</code>, 'string', '', 'Names the icon for screen readers. Without it the icon is hidden from them.'],
                ]}
              />
              <p>Anything else{isElement(fw) ? ', like a class or style,' : <>, like <code>{fw === 'react' ? 'className' : 'class'}</code>, <code>style</code> or an event handler,</>} goes straight onto the {isElement(fw) ? 'element' : <code>&lt;svg&gt;</code>}.</p>
              <Code>{usage(fw, { variant: 'solid', size: 32, class: 'text-orange-600' })}</Code>
            </>
          )}
          {s.extra}
          <H2 id="troubleshooting">Troubleshooting</H2>
          <Table head={['Problem', 'Fix']} rows={s.trouble} />
          <H2 id="next-steps">Next steps</H2>
          <ul>
            <li><Link to="/docs/color">Color</Link>: make icons match your brand.</li>
            <li><Link to="/docs/sizing">Sizing</Link>: line icons up with your text.</li>
            <li><Link to="/docs/accessibility">Accessibility</Link>: name icon-only buttons.</li>
          </ul>
        </>
      );
    },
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
        <p>The 1.5px line looks best at 20, 24, 32 and 48px. Below 16px, details start to blur.</p>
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
        <p>See <Link to="/docs/styles">The five styles</Link> for when to use each.</p>
      </>
    ),
  },
  {
    group: 'Basics',
    id: 'multicolor',
    title: 'Multicolor',
    body: ({ data, fw }) => {
      const css = `/* Your CSS */\n.brand-icon {\n  color: #1e293b;                    /* the main colour */\n  --dafyn-secondary: #f59e0b;        /* the second colour */\n}`;
      const code = {
        react: `${css}\n\n// Works on every style\n<CameraIcon className="brand-icon" />\n<CameraIcon variant="solid" className="brand-icon" />\n<CameraIcon variant="duo" className="brand-icon" />\n\n// Or with Tailwind\n<CameraIcon className="text-slate-800 [--dafyn-secondary:#f59e0b]" />`,
        vue: `${css}\n\n<CameraIcon class="brand-icon" />\n<CameraIcon variant="solid" class="brand-icon" />`,
        svelte: `${css}\n\n<CameraIcon class="brand-icon" />\n<CameraIcon variant="solid" class="brand-icon" />`,
        angular: `${css}\n\n<dafyn-icon name="camera" class="brand-icon"></dafyn-icon>\n<dafyn-icon name="camera" variant="solid" class="brand-icon"></dafyn-icon>`,
        web: `${css}\n\n<dafyn-icon name="camera" class="brand-icon"></dafyn-icon>\n<dafyn-icon name="camera" variant="solid" class="brand-icon"></dafyn-icon>`,
        svg: `<!-- SVG files are one colour (two-tone: colour and fill strength).\n     For two colours, use a framework package, or edit the file. -->`,
        android: `// Draw the icon, then its second-colour layer\n@Composable\nfun TwoColourIcon(main: Int, accent: Int, second: Color) {\n    Box {\n        Icon(painterResource(main), contentDescription = null)\n        Icon(painterResource(accent), contentDescription = null, tint = second)\n    }\n}\n\nTwoColourIcon(R.drawable.dafyn_camera_line, R.drawable.dafyn_camera_line_accent, Color(0xFFF59E0B))\n\n// Solid: the layer goes underneath\nBox {\n    Icon(painterResource(R.drawable.dafyn_camera_solid_accent), null, tint = Color(0xFFF59E0B))\n    Icon(painterResource(R.drawable.dafyn_camera_solid), null)\n}`,
      }[fw];
      return (
        <>
          <p className="lead">Two ways to add colour: the <code>color</code> style, where every icon comes in its own colours, or a second colour of your choice on any style.</p>
          <IconRow data={data} name="camera" />
          <H2 id="colour-style">The colour style</H2>
          <p>Each icon has its own hue, in two shades with a little depth: an icon in pieces has its front pieces in a main shade over the rest in a light one (the sails over the hull, the lid over the case), an icon in one piece is all main shade, and cut-out details show white: a red heart, an amber bell, a green wallet. It is made for feature lists, tiles and onboarding screens, where icons should look friendly and tell apart at a glance.</p>
          <Code>{{
            react: `<HeartIcon variant="color" />`,
            vue: `<HeartIcon variant="color" />`,
            svelte: `<HeartIcon variant="color" />`,
            angular: `<dafyn-icon name="heart" variant="color"></dafyn-icon>`,
            web: `<dafyn-icon name="heart" variant="color"></dafyn-icon>`,
            svg: `<img src="/node_modules/dafyn/svg/color/heart.svg" width="24" height="24" alt="">`,
            android: `// Image, not Icon: Icon would tint it a single colour\nImage(\n    painter = painterResource(R.drawable.dafyn_heart_color),\n    contentDescription = null,\n)`,
          }[fw]}</Code>
          <p>The colour style keeps its own colours whatever the text colour is. The hues are red, orange, amber, green, teal, sky, blue, violet and pink. For colours of your own, use the solid style with a second colour, below.{fw === 'android' ? ' In XML layouts, use the drawable in an ImageView without app:tint.' : ''}</p>
          <H2 id="what-changes">What the second colour paints</H2>
          <Table
            head={['Style', 'Second colour', 'Without it']}
            rows={[
              ['Line', 'The details inside the shape: a lens, a door, receipt lines', 'Same colour as the outline'],
              ['Solid', 'The cut-out details', 'See-through'],
              ['Two-tone', 'The soft fill', 'The icon colour at 18%'],
            ]}
          />
          <p>Some icons are a single stroke with no inside, like close or an arrow. They stay one colour.</p>
          <H2 id="two-colours">Your own second colour</H2>
          <Code>{code}</Code>
          {fw === 'android' ? (
            <p>Every icon has two extra drawables: <code>dafyn_&lt;name&gt;_line_accent</code> (the line's details) and <code>dafyn_&lt;name&gt;_solid_accent</code> (the solid's cut-outs), plus <code>_duo_fill</code> for the two-tone fill. They draw nothing for icons without details.</p>
          ) : fw !== 'svg' && (
            <>
              <p>Two CSS variables do it. Set them on the icon or on any parent, like a theme or a whole toolbar:</p>
              <Table
                head={['Variable', 'Default', 'What it does']}
                rows={[
                  [<code key="a">--dafyn-secondary</code>, <>the icon's <code key="b">color</code></>, 'The second colour, for every style.'],
                  [<code key="c">--dafyn-secondary-opacity</code>, <code key="d">0.18</code>, <>How strong the two-tone fill is. Set <code>1</code> to use your colour exactly.</>],
                ]}
              />
            </>
          )}
          <H2 id="flutter">Flutter</H2>
          <Code>{`DafynIcon(DafynIcons.heart, variant: DafynVariant.color)  // its own colours\n\nDafynIcon(\n  DafynIcons.camera,\n  variant: DafynVariant.line,              // or solid, or duo\n  color: const Color(0xFF1E293B),          // the main colour\n  secondaryColor: const Color(0xFFF59E0B), // the second colour\n)`}</Code>
          <H2 id="tips">Tips</H2>
          <ul>
            <li>Keep the main colour dark and the second one bright: the outline carries the shape, so it needs the contrast.</li>
            <li>Use one second colour per meaning, like amber for warnings and green for done, so colour adds information instead of noise.</li>
          </ul>
        </>
      );
    },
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
            android: `// Kotlin: every drawable is a typed resource id, checked when you build\nval icon: Int = R.drawable.dafyn_home_solid`,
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
        <Code>{fw === 'android' ? `// Compose: every icon inside takes this colour\nCompositionLocalProvider(LocalContentColor provides MaterialTheme.colorScheme.primary) {\n    Toolbar()\n}` : isElement(fw) ? `dafyn-icon {\n  color: #2f7d3a;\n}\n\nbutton dafyn-icon {\n  vertical-align: -0.125em;\n}` : `/* Line icons up with text */\n.icon {\n  vertical-align: -0.125em;\n}`}</Code>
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
            android: `// app/build.gradle.kts: release builds drop every drawable you do not use\nandroid {\n    buildTypes {\n        release {\n            isMinifyEnabled = true\n            isShrinkResources = true\n        }\n    }\n}`,
          }[fw]}
        </Code>
        {fw !== 'android' && <p>Avoid <code>import * as icons from 'dafyn'</code> in app code: it pulls in every icon.</p>}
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
            android: `val icons = mapOf(\n    "home" to R.drawable.dafyn_home_line,\n    "gear" to R.drawable.dafyn_gear_line,\n)\n\n@Composable\nfun MenuIcon(name: String) {\n    Icon(painterResource(icons.getValue(name)), contentDescription = null)\n}`,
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
        <p className="lead">Dafyn is open source under the MIT License. Here it is in plain words, then the full text.</p>
        <H2 id="in-short">In short</H2>
        <div className="license-cols">
          <div>
            <h3>You may</h3>
            <ul className="license-list is-yes">
              <li>Use the icons in websites, apps, documents and print, personal or commercial.</li>
              <li>Change them, fork them and share them.</li>
              <li>Ship them inside the products you build, client work included.</li>
            </ul>
          </div>
          <div>
            <h3>You must not</h3>
            <ul className="license-list is-no">
              <li>Remove the copyright and license notice from copies.</li>
              <li>Call your changed copy or fork “Dafyn”.</li>
              <li>Suggest the Dafyn project made or endorses your work.</li>
            </ul>
          </div>
        </div>

        <H2 id="credit">Credit</H2>
        <p>Not required, but it helps the project. Put this line in your app’s credits, about page or README:</p>
        <Code>{`Icons by Dafyn (https://dafyn.markiandelacruz.com), MIT License`}</Code>

        <H2 id="full-license">Full license</H2>
        <p className="muted">The same text ships with the package as <code>LICENSE.md</code>. If the summary above and this text ever disagree, this text wins.</p>
        <article className="license-text" aria-label="MIT License">
          <h3>MIT License</h3>
          <p>Copyright © 2026 markerspoint</p>
          <p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p>
          <p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
          <p>THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
          <h4>The Dafyn name</h4>
          <p>The MIT License covers the icons and code. It does not cover the name “Dafyn” or its logo. You may say your project uses Dafyn, or is based on it. A copy or fork that you change and publish must use a different name, and must not suggest that the Dafyn project made or endorses it. The official source is dafyn.markiandelacruz.com.</p>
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
          <li>A 1.5px line with round ends and corners.</li>
          <li>Chunky shapes that fill the frame, never small shapes floating in the middle.</li>
          <li>Soft corners: rounded squares over circles where a container is needed.</li>
          <li>At most three or four details inside an icon.</li>
        </ul>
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
