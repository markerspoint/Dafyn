<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 8.24V7.17a4.29 4.29 0 0 1 4.29 -4.29h1.07M15.76 2.88h1.07a4.29 4.29 0 0 1 4.29 4.29v1.07M21.12 15.76v1.07a4.29 4.29 0 0 1 -4.29 4.29h-1.07M8.24 21.12h-1.07a4.29 4.29 0 0 1 -4.29 -4.29v-1.07'/><circle cx='12' cy='8.78' r='2.68'/><path d='M7.44 17.64v-0.54A3.49 3.49 0 0 1 10.93 13.61h2.15a3.49 3.49 0 0 1 3.49 3.49v0.54z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9' r='2.5'/><path d='M7.75 17.25v-.5A3.25 3.25 0 0 1 11 13.5h2a3.25 3.25 0 0 1 3.25 3.25v.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.5a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8.78' r='2.68'/><path d='M7.44 17.64v-0.54A3.49 3.49 0 0 1 10.93 13.61h2.15a3.49 3.49 0 0 1 3.49 3.49v0.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 8.24V7.17a4.29 4.29 0 0 1 4.29 -4.29h1.07M15.76 2.88h1.07a4.29 4.29 0 0 1 4.29 4.29v1.07M21.12 15.76v1.07a4.29 4.29 0 0 1 -4.29 4.29h-1.07M8.24 21.12h-1.07a4.29 4.29 0 0 1 -4.29 -4.29v-1.07'/><circle cx='12' cy='8.78' r='2.68'/><path d='M7.44 17.64v-0.54A3.49 3.49 0 0 1 10.93 13.61h2.15a3.49 3.49 0 0 1 3.49 3.49v0.54z'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9' r='2.5'/><path d='M7.75 17.25v-.5A3.25 3.25 0 0 1 11 13.5h2a3.25 3.25 0 0 1 3.25 3.25v.5z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.5a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
