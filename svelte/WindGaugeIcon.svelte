<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 4.82 19.45 6.64a1.2 1.2 0 0 1 1.05 1.2v2.59a1.2 1.2 0 0 1 -1.05 1.2L7.09 13.44z'/><path d='M4.94 3.86v16.28M3.5 20.14h2.87'/><path d='M10.92 5.54v7.18M14.99 6.16v5.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.09 4.82 19.45 6.64a1.2 1.2 0 0 1 1.05 1.2v2.59a1.2 1.2 0 0 1 -1.05 1.2L7.09 13.44z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.92 4.34v9.58M14.99 4.34v9.58' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 4.82 19.45 6.64a1.2 1.2 0 0 1 1.05 1.2v2.59a1.2 1.2 0 0 1 -1.05 1.2L7.09 13.44z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.94 3.86v16.28M3.5 20.14h2.87'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.09 4.82 19.45 6.64a1.2 1.2 0 0 1 1.05 1.2v2.59a1.2 1.2 0 0 1 -1.05 1.2L7.09 13.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 4.82 19.45 6.64a1.2 1.2 0 0 1 1.05 1.2v2.59a1.2 1.2 0 0 1 -1.05 1.2L7.09 13.44z'/><path d='M4.94 3.86v16.28M3.5 20.14h2.87'/><path d='M10.92 5.54v7.18M14.99 6.16v5.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
