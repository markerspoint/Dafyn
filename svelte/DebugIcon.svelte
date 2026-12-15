<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5-5.5 6.5-5.5-2.75-5.5-6.5 2.3-6.5 5.5-6.5z'/><path d='M8.75 8.25a3.25 3.25 0 0 1 6.5 0z'/><path d='M6.5 13H3.5M17.5 13h3M6.75 17.25 4.25 19M17.25 17.25 19.75 19M7.5 9.5 5 7.5M16.5 9.5 19 7.5'/><path d='M4 4 20 20'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 7.5c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5-5.5 6.5-5.5-2.75-5.5-6.5 2.3-6.5 5.5-6.5z'/><path d='M8.75 8.25a3.25 3.25 0 0 1 6.5 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4 20 20' stroke-width='5'/><path d='M7.5 8.5h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5-5.5 6.5-5.5-2.75-5.5-6.5 2.3-6.5 5.5-6.5z'/><path d='M8.75 8.25a3.25 3.25 0 0 1 6.5 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 13H3.5M17.5 13h3M6.75 17.25 4.25 19M17.25 17.25 19.75 19M7.5 9.5 5 7.5M16.5 9.5 19 7.5'/><path d='M4 4 20 20'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7.5c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5-5.5 6.5-5.5-2.75-5.5-6.5 2.3-6.5 5.5-6.5z'/><path d='M8.75 8.25a3.25 3.25 0 0 1 6.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5c3.2 0 5.5 2.75 5.5 6.5s-2.3 6.5-5.5 6.5-5.5-2.75-5.5-6.5 2.3-6.5 5.5-6.5z'/><path d='M8.75 8.25a3.25 3.25 0 0 1 6.5 0z'/><path d='M6.5 13H3.5M17.5 13h3M6.75 17.25 4.25 19M17.25 17.25 19.75 19M7.5 9.5 5 7.5M16.5 9.5 19 7.5'/><path d='M4 4 20 20'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
