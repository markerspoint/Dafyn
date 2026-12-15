<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.8V7.67a2.96 2.96 0 0 1 2.96 -2.96h2.28a2.96 2.96 0 0 1 2.96 2.96V8.8h1.14V8.35a2.05 2.05 0 0 1 2.05 -2.05h2.05a2.05 2.05 0 0 1 2.05 2.05v7.52a3.42 3.42 0 0 1 -3.42 3.42H7.67a3.42 3.42 0 0 1 -3.42 -3.42z'/><path d='M13.6 9.03h6.15'/><path d='M7.9 14.28h8.21'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.6 9.03h6.15' stroke-width='1.6'/><path d='M7.9 14.28h8.21'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.8V7.67a2.96 2.96 0 0 1 2.96 -2.96h2.28a2.96 2.96 0 0 1 2.96 2.96V8.8h1.14V8.35a2.05 2.05 0 0 1 2.05 -2.05h2.05a2.05 2.05 0 0 1 2.05 2.05v7.52a3.42 3.42 0 0 1 -3.42 3.42H7.67a3.42 3.42 0 0 1 -3.42 -3.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 8.8V7.67a2.96 2.96 0 0 1 2.96 -2.96h2.28a2.96 2.96 0 0 1 2.96 2.96V8.8h1.14V8.35a2.05 2.05 0 0 1 2.05 -2.05h2.05a2.05 2.05 0 0 1 2.05 2.05v7.52a3.42 3.42 0 0 1 -3.42 3.42H7.67a3.42 3.42 0 0 1 -3.42 -3.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.8V7.67a2.96 2.96 0 0 1 2.96 -2.96h2.28a2.96 2.96 0 0 1 2.96 2.96V8.8h1.14V8.35a2.05 2.05 0 0 1 2.05 -2.05h2.05a2.05 2.05 0 0 1 2.05 2.05v7.52a3.42 3.42 0 0 1 -3.42 3.42H7.67a3.42 3.42 0 0 1 -3.42 -3.42z'/><path d='M13.6 9.03h6.15'/><path d='M7.9 14.28h8.21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
