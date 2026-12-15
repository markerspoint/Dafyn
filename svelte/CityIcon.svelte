<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V12.5a2 2 0 0 1 2-2h3V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v7h2.5a2 2 0 0 1 2 2v6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.25 7.5h1.5M11.25 11.25h1.5M11.25 15h1.5M6.25 14.25v.5M17.75 16.5v.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 20.5V12.5a2 2 0 0 1 2-2h3V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v7h2.5a2 2 0 0 1 2 2v6z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 7.5h1.5M11.25 11.25h1.5M11.25 15h1.5M6.25 14.25v.5M17.75 16.5v.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V12.5a2 2 0 0 1 2-2h3V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v7h2.5a2 2 0 0 1 2 2v6z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.5V12.5a2 2 0 0 1 2-2h3V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v7h2.5a2 2 0 0 1 2 2v6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V12.5a2 2 0 0 1 2-2h3V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v7h2.5a2 2 0 0 1 2 2v6z'/><path d='M11.25 7.5h1.5M11.25 11.25h1.5M11.25 15h1.5M6.25 14.25v.5M17.75 16.5v.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
