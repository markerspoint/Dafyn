<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 3.14h6.71a4.29 4.29 0 0 1 0 8.59H5.83z'/><path d='M5.83 11.73h7.78a4.56 4.56 0 0 1 0 9.12H5.83z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.25 3.75h6.25a4 4 0 0 1 0 8H6.25z'/><path d='M6.25 11.75h7.25a4.25 4.25 0 0 1 0 8.5H6.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 11.75h3.25' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 3.75h6.25a4 4 0 0 1 0 8H6.25z'/><path d='M6.25 11.75h7.25a4.25 4.25 0 0 1 0 8.5H6.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.83 3.14h6.71a4.29 4.29 0 0 1 0 8.59H5.83z'/><path d='M5.83 11.73h7.78a4.56 4.56 0 0 1 0 9.12H5.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 3.14h6.71a4.29 4.29 0 0 1 0 8.59H5.83z'/><path d='M5.83 11.73h7.78a4.56 4.56 0 0 1 0 9.12H5.83z'/></g>", "color": "<g fill=\"#bbf7d0\" stroke=\"none\"><path d='M6.25 3.75h6.25a4 4 0 0 1 0 8H6.25z'/><path d='M6.25 11.75h7.25a4.25 4.25 0 0 1 0 8.5H6.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 11.75h3.25' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 3.75h6.25a4 4 0 0 1 0 8H6.25z'/><path d='M6.25 11.75h7.25a4.25 4.25 0 0 1 0 8.5H6.25z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
