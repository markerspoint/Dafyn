<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.25c0-1 .75-1.5 1.75-1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V12a2 2 0 0 1 4 0v5.25a3.25 3.25 0 0 1-3.25 3.25H4.5a1.25 1.25 0 0 1-1.25-1.25z'/><circle cx='10.5' cy='11.5' r='6'/><path d='M10.5 11.5a1 1 0 0 1 1 1 2 2 0 0 1-2 2 3 3 0 0 1-3-3 4 4 0 0 1 4-4'/><path d='M17.75 10.25 17 6.75M20.25 10.25 21 6.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 12.5a6 6 0 0 1-2 4' stroke-width='1.5'/><path d='M10.5 11.5a1 1 0 0 1 1 1 2 2 0 0 1-2 2 3 3 0 0 1-3-3 4 4 0 0 1 4-4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.25c0-1 .75-1.5 1.75-1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V12a2 2 0 0 1 4 0v5.25a3.25 3.25 0 0 1-3.25 3.25H4.5a1.25 1.25 0 0 1-1.25-1.25z'/><circle cx='10.5' cy='11.5' r='6'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 10.25 17 6.75M20.25 10.25 21 6.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 19.25c0-1 .75-1.5 1.75-1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V12a2 2 0 0 1 4 0v5.25a3.25 3.25 0 0 1-3.25 3.25H4.5a1.25 1.25 0 0 1-1.25-1.25z'/><circle cx='10.5' cy='11.5' r='6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.25c0-1 .75-1.5 1.75-1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V12a2 2 0 0 1 4 0v5.25a3.25 3.25 0 0 1-3.25 3.25H4.5a1.25 1.25 0 0 1-1.25-1.25z'/><circle cx='10.5' cy='11.5' r='6'/><path d='M10.5 11.5a1 1 0 0 1 1 1 2 2 0 0 1-2 2 3 3 0 0 1-3-3 4 4 0 0 1 4-4'/><path d='M17.75 10.25 17 6.75M20.25 10.25 21 6.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
