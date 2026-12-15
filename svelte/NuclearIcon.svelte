<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.81 20.5c2.21 -2.65 3.32 -4.87 2.65 -8.85h7.08c-0.66 3.98 0.44 6.19 2.65 8.85z'/><path d='M8.9 9h7.3a1.86 1.86 0 0 0 0.09 -3.72 2.74 2.74 0 0 0 -5 -0.31A2.04 2.04 0 0 0 8.9 9z'/><path d='M8.81 14.75h6.37'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.81 20.5c2.21 -2.65 3.32 -4.87 2.65 -8.85h7.08c-0.66 3.98 0.44 6.19 2.65 8.85z'/><path d='M8.9 9h7.3a1.86 1.86 0 0 0 0.09 -3.72 2.74 2.74 0 0 0 -5 -0.31A2.04 2.04 0 0 0 8.9 9z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.58 14.75h8.85' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.81 20.5c2.21 -2.65 3.32 -4.87 2.65 -8.85h7.08c-0.66 3.98 0.44 6.19 2.65 8.85z'/><path d='M8.9 9h7.3a1.86 1.86 0 0 0 0.09 -3.72 2.74 2.74 0 0 0 -5 -0.31A2.04 2.04 0 0 0 8.9 9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.81 20.5c2.21 -2.65 3.32 -4.87 2.65 -8.85h7.08c-0.66 3.98 0.44 6.19 2.65 8.85z'/><path d='M8.9 9h7.3a1.86 1.86 0 0 0 0.09 -3.72 2.74 2.74 0 0 0 -5 -0.31A2.04 2.04 0 0 0 8.9 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.81 20.5c2.21 -2.65 3.32 -4.87 2.65 -8.85h7.08c-0.66 3.98 0.44 6.19 2.65 8.85z'/><path d='M8.9 9h7.3a1.86 1.86 0 0 0 0.09 -3.72 2.74 2.74 0 0 0 -5 -0.31A2.04 2.04 0 0 0 8.9 9z'/><path d='M8.81 14.75h6.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
