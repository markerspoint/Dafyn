<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.18A2.83 2.83 0 0 1 6.57 6.34l5.43 0.71L17.43 6.34A2.83 2.83 0 0 1 20.5 9.18v3.31a5.19 5.19 0 0 1 -5.19 5.19c-1.42 0 -2.6 -0.71 -3.31 -1.84-0.71 1.13 -1.89 1.84 -3.31 1.84A5.19 5.19 0 0 1 3.5 12.48z'/><path d='M7.04 11.54h2.83M14.12 11.54h2.83'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.04 11.54h2.83M14.12 11.54h2.83' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.18A2.83 2.83 0 0 1 6.57 6.34l5.43 0.71L17.43 6.34A2.83 2.83 0 0 1 20.5 9.18v3.31a5.19 5.19 0 0 1 -5.19 5.19c-1.42 0 -2.6 -0.71 -3.31 -1.84-0.71 1.13 -1.89 1.84 -3.31 1.84A5.19 5.19 0 0 1 3.5 12.48z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.18A2.83 2.83 0 0 1 6.57 6.34l5.43 0.71L17.43 6.34A2.83 2.83 0 0 1 20.5 9.18v3.31a5.19 5.19 0 0 1 -5.19 5.19c-1.42 0 -2.6 -0.71 -3.31 -1.84-0.71 1.13 -1.89 1.84 -3.31 1.84A5.19 5.19 0 0 1 3.5 12.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.18A2.83 2.83 0 0 1 6.57 6.34l5.43 0.71L17.43 6.34A2.83 2.83 0 0 1 20.5 9.18v3.31a5.19 5.19 0 0 1 -5.19 5.19c-1.42 0 -2.6 -0.71 -3.31 -1.84-0.71 1.13 -1.89 1.84 -3.31 1.84A5.19 5.19 0 0 1 3.5 12.48z'/><path d='M7.04 11.54h2.83M14.12 11.54h2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
