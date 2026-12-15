<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5 5 12.5l3.75-.75 1.75 3.25-1 5h-5z'/><path d='M13.5 15.25 15 12l4-.25 2 3.5-1.75 4.75H14.5z'/><path d='M8.5 6.5 10.5 3.25H14l1.75 3-1.5 2.5H10z'/><path d='M5 12.5 7.5 16h3M15 12l2 3.25h4M10.5 3.25 12 6.25h3.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12.5 7.5 16h3M15 12l2 3.25h4M10.5 3.25 12 6.25h3.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5 5 12.5l3.75-.75 1.75 3.25-1 5h-5z'/><path d='M13.5 15.25 15 12l4-.25 2 3.5-1.75 4.75H14.5z'/><path d='M8.5 6.5 10.5 3.25H14l1.75 3-1.5 2.5H10z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 16.5 5 12.5l3.75-.75 1.75 3.25-1 5h-5z'/><path d='M13.5 15.25 15 12l4-.25 2 3.5-1.75 4.75H14.5z'/><path d='M8.5 6.5 10.5 3.25H14l1.75 3-1.5 2.5H10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5 5 12.5l3.75-.75 1.75 3.25-1 5h-5z'/><path d='M13.5 15.25 15 12l4-.25 2 3.5-1.75 4.75H14.5z'/><path d='M8.5 6.5 10.5 3.25H14l1.75 3-1.5 2.5H10z'/><path d='M5 12.5 7.5 16h3M15 12l2 3.25h4M10.5 3.25 12 6.25h3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
