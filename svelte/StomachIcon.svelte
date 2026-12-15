<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h3v4.25c0 1.5.75 2.25 1.75 2.25 1.25 0 1.5-1.5 2.5-2.75.75-1 1.75-1.5 3-1.5 2 0 3.25 2 3.25 4.75 0 5.75-4.5 10.75-10.75 10.75-3.25 0-6-2-6-5 0-2.5 1.5-4.5 3.25-5.5z'/><path d='M7.5 15.5c1.25 1.5 3.25 2 5.25 1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 15.5c1.25 1.5 3.25 2 5.25 1.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h3v4.25c0 1.5.75 2.25 1.75 2.25 1.25 0 1.5-1.5 2.5-2.75.75-1 1.75-1.5 3-1.5 2 0 3.25 2 3.25 4.75 0 5.75-4.5 10.75-10.75 10.75-3.25 0-6-2-6-5 0-2.5 1.5-4.5 3.25-5.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 2.75h3v4.25c0 1.5.75 2.25 1.75 2.25 1.25 0 1.5-1.5 2.5-2.75.75-1 1.75-1.5 3-1.5 2 0 3.25 2 3.25 4.75 0 5.75-4.5 10.75-10.75 10.75-3.25 0-6-2-6-5 0-2.5 1.5-4.5 3.25-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75h3v4.25c0 1.5.75 2.25 1.75 2.25 1.25 0 1.5-1.5 2.5-2.75.75-1 1.75-1.5 3-1.5 2 0 3.25 2 3.25 4.75 0 5.75-4.5 10.75-10.75 10.75-3.25 0-6-2-6-5 0-2.5 1.5-4.5 3.25-5.5z'/><path d='M7.5 15.5c1.25 1.5 3.25 2 5.25 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
