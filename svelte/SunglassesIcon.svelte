<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.5h7.5v3.25a3.75 3.75 0 0 1-3.75 3.75A3.75 3.75 0 0 1 3 11.75z'/><path d='M13.5 8.5H21v3.25a3.75 3.75 0 0 1-3.75 3.75 3.75 3.75 0 0 1-3.75-3.75z'/><path d='M10.5 10c1-.7 2-.7 3 0'/><path d='M5.5 12.25l1.75-1.75M16 12.25l1.75-1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 12.25l1.75-1.75M16 12.25l1.75-1.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.5h7.5v3.25a3.75 3.75 0 0 1-3.75 3.75A3.75 3.75 0 0 1 3 11.75z'/><path d='M13.5 8.5H21v3.25a3.75 3.75 0 0 1-3.75 3.75 3.75 3.75 0 0 1-3.75-3.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 10c1-.7 2-.7 3 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 8.5h7.5v3.25a3.75 3.75 0 0 1-3.75 3.75A3.75 3.75 0 0 1 3 11.75z'/><path d='M13.5 8.5H21v3.25a3.75 3.75 0 0 1-3.75 3.75 3.75 3.75 0 0 1-3.75-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.5h7.5v3.25a3.75 3.75 0 0 1-3.75 3.75A3.75 3.75 0 0 1 3 11.75z'/><path d='M13.5 8.5H21v3.25a3.75 3.75 0 0 1-3.75 3.75 3.75 3.75 0 0 1-3.75-3.75z'/><path d='M10.5 10c1-.7 2-.7 3 0'/><path d='M5.5 12.25l1.75-1.75M16 12.25l1.75-1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
