<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.75c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5 -5.5 6.5-5.5 -2.75 -5.5 -6.5 2.3 -6.5 5.5 -6.5z'/><path d='M8.75 7.5a3.25 3.25 0 0 1 6.5 0z'/><path d='M6.5 12.25H3.5M17.5 12.25h3M6.75 16.5 4.25 18.25M17.25 16.5 19.75 18.25M7.5 8.75 5 6.75M16.5 8.75 19 6.75'/><path d='M12 10.25v8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.25v8' stroke-width='1.75'/><path d='M7.5 7.75h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.75c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5 -5.5 6.5-5.5 -2.75 -5.5 -6.5 2.3 -6.5 5.5 -6.5z'/><path d='M8.75 7.5a3.25 3.25 0 0 1 6.5 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 12.25H3.5M17.5 12.25h3M6.75 16.5 4.25 18.25M17.25 16.5 19.75 18.25M7.5 8.75 5 6.75M16.5 8.75 19 6.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.75c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5 -5.5 6.5-5.5 -2.75 -5.5 -6.5 2.3 -6.5 5.5 -6.5z'/><path d='M8.75 7.5a3.25 3.25 0 0 1 6.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.75c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5 -5.5 6.5-5.5 -2.75 -5.5 -6.5 2.3 -6.5 5.5 -6.5z'/><path d='M8.75 7.5a3.25 3.25 0 0 1 6.5 0z'/><path d='M6.5 12.25H3.5M17.5 12.25h3M6.75 16.5 4.25 18.25M17.25 16.5 19.75 18.25M7.5 8.75 5 6.75M16.5 8.75 19 6.75'/><path d='M12 10.25v8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
