<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.32h17l-2.15 4.65a1.79 1.79 0 0 1 -1.61 1.16H7.26a1.79 1.79 0 0 1 -1.61 -1.16z'/><path d='M7.08 11.32V8.42A1.57 1.57 0 0 1 8.64 6.85h3.22a1.34 1.34 0 0 1 1.12 0.58L15.58 11.32'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 11.32h17l-2.15 4.65a1.79 1.79 0 0 1 -1.61 1.16H7.26a1.79 1.79 0 0 1 -1.61 -1.16z'/><path d='M7.08 11.32V8.42A1.57 1.57 0 0 1 8.64 6.85h3.22a1.34 1.34 0 0 1 1.12 0.58L15.58 11.32z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 11.32h15.21' stroke-width='1.5'/><path d='M9.32 9.09h2.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.32h17l-2.15 4.65a1.79 1.79 0 0 1 -1.61 1.16H7.26a1.79 1.79 0 0 1 -1.61 -1.16z'/><path d='M7.08 11.32V8.42A1.57 1.57 0 0 1 8.64 6.85h3.22a1.34 1.34 0 0 1 1.12 0.58L15.58 11.32z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.32h17l-2.15 4.65a1.79 1.79 0 0 1 -1.61 1.16H7.26a1.79 1.79 0 0 1 -1.61 -1.16z'/><path d='M7.08 11.32V8.42A1.57 1.57 0 0 1 8.64 6.85h3.22a1.34 1.34 0 0 1 1.12 0.58L15.58 11.32z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.32h17l-2.15 4.65a1.79 1.79 0 0 1 -1.61 1.16H7.26a1.79 1.79 0 0 1 -1.61 -1.16z'/><path d='M7.08 11.32V8.42A1.57 1.57 0 0 1 8.64 6.85h3.22a1.34 1.34 0 0 1 1.12 0.58L15.58 11.32'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
