<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5c0-2.5 1.5-4.5 3.25-5.5L7.5 7.5l2 1.5 1.25-3 2 2.25 1.75-2.75 1.25 3 2.25-1.5.25 3 2.25.75-1.25 2.25 1.5 1.75-1.75 1.25c.25 1.25 0 2.5-.75 3.5H5a2 2 0 0 1-2-2z'/><path d='M6.5 14.25v0.01'/><path d='M8 19.25v1.5M15.5 19.25v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11c-.75 2-.75 4.5.25 7.25' stroke-width='1.5'/><path d='M6.5 14.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5c0-2.5 1.5-4.5 3.25-5.5L7.5 7.5l2 1.5 1.25-3 2 2.25 1.75-2.75 1.25 3 2.25-1.5.25 3 2.25.75-1.25 2.25 1.5 1.75-1.75 1.25c.25 1.25 0 2.5-.75 3.5H5a2 2 0 0 1-2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 19.25v1.5M15.5 19.25v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 16.5c0-2.5 1.5-4.5 3.25-5.5L7.5 7.5l2 1.5 1.25-3 2 2.25 1.75-2.75 1.25 3 2.25-1.5.25 3 2.25.75-1.25 2.25 1.5 1.75-1.75 1.25c.25 1.25 0 2.5-.75 3.5H5a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5c0-2.5 1.5-4.5 3.25-5.5L7.5 7.5l2 1.5 1.25-3 2 2.25 1.75-2.75 1.25 3 2.25-1.5.25 3 2.25.75-1.25 2.25 1.5 1.75-1.75 1.25c.25 1.25 0 2.5-.75 3.5H5a2 2 0 0 1-2-2z'/><path d='M6.5 14.25v0.01'/><path d='M8 19.25v1.5M15.5 19.25v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
