<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 4.5A3.5 3.5 0 0 1 12 6.75c1.75 1.75 2.5 4 2.25 6.5l4.5 6a1 1 0 0 1-1.4 1.4l-5.6-4.4c-3 .25-5.25-1.5-5.75-4.75L5.75 9C4.5 9.25 3.5 8.5 3.5 7.25 3.5 5.75 4.5 4.75 6.25 4.5z'/><path d='M6.5 5c.5 1.25.5 2.5-.25 3.75'/><path d='M10 9.75c1.25 1.5 1.75 3.25 1.5 5'/><path d='M9.25 6.75v0.01'/><path d='M5.25 18.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 5c.5 1.25.5 2.5-.25 3.75'/><path d='M10 9.75c1.25 1.5 1.75 3.25 1.5 5'/><path d='M9.25 6.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 4.5A3.5 3.5 0 0 1 12 6.75c1.75 1.75 2.5 4 2.25 6.5l4.5 6a1 1 0 0 1-1.4 1.4l-5.6-4.4c-3 .25-5.25-1.5-5.75-4.75L5.75 9C4.5 9.25 3.5 8.5 3.5 7.25 3.5 5.75 4.5 4.75 6.25 4.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 18.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 4.5A3.5 3.5 0 0 1 12 6.75c1.75 1.75 2.5 4 2.25 6.5l4.5 6a1 1 0 0 1-1.4 1.4l-5.6-4.4c-3 .25-5.25-1.5-5.75-4.75L5.75 9C4.5 9.25 3.5 8.5 3.5 7.25 3.5 5.75 4.5 4.75 6.25 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 4.5A3.5 3.5 0 0 1 12 6.75c1.75 1.75 2.5 4 2.25 6.5l4.5 6a1 1 0 0 1-1.4 1.4l-5.6-4.4c-3 .25-5.25-1.5-5.75-4.75L5.75 9C4.5 9.25 3.5 8.5 3.5 7.25 3.5 5.75 4.5 4.75 6.25 4.5z'/><path d='M6.5 5c.5 1.25.5 2.5-.25 3.75'/><path d='M10 9.75c1.25 1.5 1.75 3.25 1.5 5'/><path d='M9.25 6.75v0.01'/><path d='M5.25 18.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
