<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17.5V8.75A1.75 1.75 0 0 1 4.75 7h2.5c.75 0 1.25.5 1.5 1.25.5 1.5 2 2.25 3.25 2.25h.5l5.25 2.25c2 .75 3.25 2.25 3.25 4.25v.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><path d='M3 16.25h18'/><path d='M11.5 10.75l-1 1.5M14.25 11.5l-1 1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 16.25h19' stroke-width='1.6'/><path d='M11.5 10.75l-1 1.5M14.25 11.5l-1 1.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17.5V8.75A1.75 1.75 0 0 1 4.75 7h2.5c.75 0 1.25.5 1.5 1.25.5 1.5 2 2.25 3.25 2.25h.5l5.25 2.25c2 .75 3.25 2.25 3.25 4.25v.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 17.5V8.75A1.75 1.75 0 0 1 4.75 7h2.5c.75 0 1.25.5 1.5 1.25.5 1.5 2 2.25 3.25 2.25h.5l5.25 2.25c2 .75 3.25 2.25 3.25 4.25v.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17.5V8.75A1.75 1.75 0 0 1 4.75 7h2.5c.75 0 1.25.5 1.5 1.25.5 1.5 2 2.25 3.25 2.25h.5l5.25 2.25c2 .75 3.25 2.25 3.25 4.25v.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><path d='M3 16.25h18'/><path d='M11.5 10.75l-1 1.5M14.25 11.5l-1 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
