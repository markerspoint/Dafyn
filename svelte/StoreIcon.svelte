<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.4 4.92 5.39a2.12 2.12 0 0 1 2 -1.42h10.16A2.12 2.12 0 0 1 19.08 5.39l1.42 4.01a2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0z'/><path d='M5.15 11.53v6.14A2.36 2.36 0 0 0 7.51 20.03h8.97a2.36 2.36 0 0 0 2.36 -2.36v-6.14'/><path d='M10.11 20.03v-3.31a1.89 1.89 0 0 1 3.78 0v3.31'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 20.03v-3.31a1.89 1.89 0 0 1 3.78 0v3.31z' fill='black'/><path d='M5.15 12.38h13.69' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.4 4.92 5.39a2.12 2.12 0 0 1 2 -1.42h10.16A2.12 2.12 0 0 1 19.08 5.39l1.42 4.01a2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0z'/><rect x='5.15' y='9.17' width='13.69' height='10.86' rx='2.36'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.4 4.92 5.39a2.12 2.12 0 0 1 2 -1.42h10.16A2.12 2.12 0 0 1 19.08 5.39l1.42 4.01a2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0z'/><rect x='5.15' y='9.17' width='13.69' height='10.86' rx='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.4 4.92 5.39a2.12 2.12 0 0 1 2 -1.42h10.16A2.12 2.12 0 0 1 19.08 5.39l1.42 4.01a2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0 2.12 2.12 0 0 1 -4.25 0z'/><path d='M5.15 11.53v6.14A2.36 2.36 0 0 0 7.51 20.03h8.97a2.36 2.36 0 0 0 2.36 -2.36v-6.14'/><path d='M10.11 20.03v-3.31a1.89 1.89 0 0 1 3.78 0v3.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
