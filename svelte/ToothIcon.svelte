<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5c1.5 0 2.75.75 4.5.75s3-.75 4.5-.75c2.5 0 4 2 4 4.75 0 2.5-1 4-1.75 5.75-.75 1.75-1 6.75-3.25 6.75-1.75 0-1.5-4.5-3.5-4.5s-1.75 4.5-3.5 4.5c-2.25 0-2.5-5-3.25-6.75C4.5 12.25 3.5 10.75 3.5 8.25c0-2.75 1.5-4.75 4-4.75z'/><path d='M7 8.5a2.25 2.25 0 0 1 2-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 8.5a2.25 2.25 0 0 1 2-2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5c1.5 0 2.75.75 4.5.75s3-.75 4.5-.75c2.5 0 4 2 4 4.75 0 2.5-1 4-1.75 5.75-.75 1.75-1 6.75-3.25 6.75-1.75 0-1.5-4.5-3.5-4.5s-1.75 4.5-3.5 4.5c-2.25 0-2.5-5-3.25-6.75C4.5 12.25 3.5 10.75 3.5 8.25c0-2.75 1.5-4.75 4-4.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 3.5c1.5 0 2.75.75 4.5.75s3-.75 4.5-.75c2.5 0 4 2 4 4.75 0 2.5-1 4-1.75 5.75-.75 1.75-1 6.75-3.25 6.75-1.75 0-1.5-4.5-3.5-4.5s-1.75 4.5-3.5 4.5c-2.25 0-2.5-5-3.25-6.75C4.5 12.25 3.5 10.75 3.5 8.25c0-2.75 1.5-4.75 4-4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5c1.5 0 2.75.75 4.5.75s3-.75 4.5-.75c2.5 0 4 2 4 4.75 0 2.5-1 4-1.75 5.75-.75 1.75-1 6.75-3.25 6.75-1.75 0-1.5-4.5-3.5-4.5s-1.75 4.5-3.5 4.5c-2.25 0-2.5-5-3.25-6.75C4.5 12.25 3.5 10.75 3.5 8.25c0-2.75 1.5-4.75 4-4.75z'/><path d='M7 8.5a2.25 2.25 0 0 1 2-2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
