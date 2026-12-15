<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6.5h1.1a1 1 0 0 1 .85.45L7.75 10.5h10.5a2.5 2.5 0 0 1 0 5H6.6a2 2 0 0 1-1.9-1.4L2.5 7.75a1 1 0 0 1 .75-1.25z' transform='rotate(-18 12 12)'/><path d='M9.75 15.5 8 19.25h2.25l4-3.75' transform='rotate(-18 12 12)'/><path d='M2.75 21h18.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 15.5h6' transform='rotate(-18 12 12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6.5h1.1a1 1 0 0 1 .85.45L7.75 10.5h10.5a2.5 2.5 0 0 1 0 5H6.6a2 2 0 0 1-1.9-1.4L2.5 7.75a1 1 0 0 1 .75-1.25z' transform='rotate(-18 12 12)'/><path d='M9.75 15.5 8 19.25h2.25l4-3.75z' transform='rotate(-18 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 21h18.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 6.5h1.1a1 1 0 0 1 .85.45L7.75 10.5h10.5a2.5 2.5 0 0 1 0 5H6.6a2 2 0 0 1-1.9-1.4L2.5 7.75a1 1 0 0 1 .75-1.25z' transform='rotate(-18 12 12)'/><path d='M9.75 15.5 8 19.25h2.25l4-3.75z' transform='rotate(-18 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6.5h1.1a1 1 0 0 1 .85.45L7.75 10.5h10.5a2.5 2.5 0 0 1 0 5H6.6a2 2 0 0 1-1.9-1.4L2.5 7.75a1 1 0 0 1 .75-1.25z' transform='rotate(-18 12 12)'/><path d='M9.75 15.5 8 19.25h2.25l4-3.75' transform='rotate(-18 12 12)'/><path d='M2.75 21h18.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
