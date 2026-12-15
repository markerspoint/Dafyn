<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.94' y='8.94' width='6.12' height='6.12' rx='1.63'/><path d='M12 8.94v2.04'/><path d='M5.07 12A6.93 6.93 0 0 1 16.89 7.11M16.89 4.25V7.11h-2.86M18.93 12A6.93 6.93 0 0 1 7.11 16.89M7.11 19.75V16.89h2.86'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='8.94' y='8.94' width='6.12' height='6.12' rx='1.63'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.94v2.04' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.94' y='8.94' width='6.12' height='6.12' rx='1.63'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.07 12A6.93 6.93 0 0 1 16.89 7.11M16.89 4.25V7.11h-2.86M18.93 12A6.93 6.93 0 0 1 7.11 16.89M7.11 19.75V16.89h2.86'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.94' y='8.94' width='6.12' height='6.12' rx='1.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.94' y='8.94' width='6.12' height='6.12' rx='1.63'/><path d='M12 8.94v2.04'/><path d='M5.07 12A6.93 6.93 0 0 1 16.89 7.11M16.89 4.25V7.11h-2.86M18.93 12A6.93 6.93 0 0 1 7.11 16.89M7.11 19.75V16.89h2.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
