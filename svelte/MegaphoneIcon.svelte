<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 10a2 2 0 0 1 2-2h3l7.6-4.25c.66-.37 1.4.1 1.4.85v14.8c0 .75-.74 1.22-1.4.85L8.75 16h-3a2 2 0 0 1-2-2z'/><path d='M8.75 8v8'/><path d='M7.25 16.5 8.5 20.5M20.75 10v4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.75 10a2 2 0 0 1 2-2h3l7.6-4.25c.66-.37 1.4.1 1.4.85v14.8c0 .75-.74 1.22-1.4.85L8.75 16h-3a2 2 0 0 1-2-2z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 8.5v7' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 10a2 2 0 0 1 2-2h3l7.6-4.25c.66-.37 1.4.1 1.4.85v14.8c0 .75-.74 1.22-1.4.85L8.75 16h-3a2 2 0 0 1-2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 16.5 8.5 20.5M20.75 10v4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 10a2 2 0 0 1 2-2h3l7.6-4.25c.66-.37 1.4.1 1.4.85v14.8c0 .75-.74 1.22-1.4.85L8.75 16h-3a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 10a2 2 0 0 1 2-2h3l7.6-4.25c.66-.37 1.4.1 1.4.85v14.8c0 .75-.74 1.22-1.4.85L8.75 16h-3a2 2 0 0 1-2-2z'/><path d='M8.75 8v8'/><path d='M7.25 16.5 8.5 20.5M20.75 10v4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
