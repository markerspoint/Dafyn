<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.5h3.25a1.5 1.5 0 0 1 1.5 1.5c0 1 .75 1.75 1.75 1.75H11l6.75 3.25h.25a3.5 3.5 0 0 1 3.5 3.5v1.5a2.5 2.5 0 0 1-2.5 2.5H5a2 2 0 0 1-2-2V7a.5.5 0 0 1 .5-.5z'/><path d='M3 16.25h18.5M11.75 12.25l1-1.75M14.75 13.75l1-1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.25h18.5M11.75 12.25l1-1.75M14.75 13.75l1-1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.5h3.25a1.5 1.5 0 0 1 1.5 1.5c0 1 .75 1.75 1.75 1.75H11l6.75 3.25h.25a3.5 3.5 0 0 1 3.5 3.5v1.5a2.5 2.5 0 0 1-2.5 2.5H5a2 2 0 0 1-2-2V7a.5.5 0 0 1 .5-.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.5h3.25a1.5 1.5 0 0 1 1.5 1.5c0 1 .75 1.75 1.75 1.75H11l6.75 3.25h.25a3.5 3.5 0 0 1 3.5 3.5v1.5a2.5 2.5 0 0 1-2.5 2.5H5a2 2 0 0 1-2-2V7a.5.5 0 0 1 .5-.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.5h3.25a1.5 1.5 0 0 1 1.5 1.5c0 1 .75 1.75 1.75 1.75H11l6.75 3.25h.25a3.5 3.5 0 0 1 3.5 3.5v1.5a2.5 2.5 0 0 1-2.5 2.5H5a2 2 0 0 1-2-2V7a.5.5 0 0 1 .5-.5z'/><path d='M3 16.25h18.5M11.75 12.25l1-1.75M14.75 13.75l1-1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
