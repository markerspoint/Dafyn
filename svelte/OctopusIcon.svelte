<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a6.5 6.5 0 0 1 6.5 6.5V12c0 1.75-1.5 3.25-3.25 3.25h-6.5A3.25 3.25 0 0 1 5.5 12V9.5A6.5 6.5 0 0 1 12 3z'/><path d='M9.75 10v0.5M14.25 10v0.5'/><path d='M6.75 14.5c0 2.5-1 4.25-3 4.75M10 15.25c0 2.5-.25 4.25-1.5 5.5M14 15.25c0 2.5.25 4.25 1.5 5.5M17.25 14.5c0 2.5 1 4.25 3 4.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 10v0.5M14.25 10v0.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a6.5 6.5 0 0 1 6.5 6.5V12c0 1.75-1.5 3.25-3.25 3.25h-6.5A3.25 3.25 0 0 1 5.5 12V9.5A6.5 6.5 0 0 1 12 3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5c0 2.5-1 4.25-3 4.75M10 15.25c0 2.5-.25 4.25-1.5 5.5M14 15.25c0 2.5.25 4.25 1.5 5.5M17.25 14.5c0 2.5 1 4.25 3 4.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3a6.5 6.5 0 0 1 6.5 6.5V12c0 1.75-1.5 3.25-3.25 3.25h-6.5A3.25 3.25 0 0 1 5.5 12V9.5A6.5 6.5 0 0 1 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a6.5 6.5 0 0 1 6.5 6.5V12c0 1.75-1.5 3.25-3.25 3.25h-6.5A3.25 3.25 0 0 1 5.5 12V9.5A6.5 6.5 0 0 1 12 3z'/><path d='M9.75 10v0.5M14.25 10v0.5'/><path d='M6.75 14.5c0 2.5-1 4.25-3 4.75M10 15.25c0 2.5-.25 4.25-1.5 5.5M14 15.25c0 2.5.25 4.25 1.5 5.5M17.25 14.5c0 2.5 1 4.25 3 4.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
