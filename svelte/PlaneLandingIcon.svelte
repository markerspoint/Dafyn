<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 6.24h1.01a0.92 0.92 0 0 1 0.78 0.41L8.09 9.91h9.65a2.3 2.3 0 0 1 0 4.59H7.04a1.84 1.84 0 0 1 -1.75 -1.29L3.27 7.38a0.92 0.92 0 0 1 0.69 -1.15z' transform='rotate(14 12 11.29)'/><path d='M9.93 14.51 8.32 17.95h2.07l3.68 -3.45' transform='rotate(14 12 11.29)'/><path d='M3.5 19.56h17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 14.51h5.51' transform='rotate(14 12 11.29)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 6.24h1.01a0.92 0.92 0 0 1 0.78 0.41L8.09 9.91h9.65a2.3 2.3 0 0 1 0 4.59H7.04a1.84 1.84 0 0 1 -1.75 -1.29L3.27 7.38a0.92 0.92 0 0 1 0.69 -1.15z' transform='rotate(14 12 11.29)'/><path d='M9.93 14.51 8.32 17.95h2.07l3.68 -3.45z' transform='rotate(14 12 11.29)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.56h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.96 6.24h1.01a0.92 0.92 0 0 1 0.78 0.41L8.09 9.91h9.65a2.3 2.3 0 0 1 0 4.59H7.04a1.84 1.84 0 0 1 -1.75 -1.29L3.27 7.38a0.92 0.92 0 0 1 0.69 -1.15z' transform='rotate(14 12 11.29)'/><path d='M9.93 14.51 8.32 17.95h2.07l3.68 -3.45z' transform='rotate(14 12 11.29)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 6.24h1.01a0.92 0.92 0 0 1 0.78 0.41L8.09 9.91h9.65a2.3 2.3 0 0 1 0 4.59H7.04a1.84 1.84 0 0 1 -1.75 -1.29L3.27 7.38a0.92 0.92 0 0 1 0.69 -1.15z' transform='rotate(14 12 11.29)'/><path d='M9.93 14.51 8.32 17.95h2.07l3.68 -3.45' transform='rotate(14 12 11.29)'/><path d='M3.5 19.56h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
