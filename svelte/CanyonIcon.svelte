<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 5.5H7.75L10 12 8.75 15.25 10.5 20.5h-6a2 2 0 0 1-2-2z'/><path d='M21.5 5.5h-5.25L14.25 11l1 3.5-1.75 6h6a2 2 0 0 0 2-2z'/><path d='M4.75 11.25h2.5M17 14.25h2.5'/><path d='M10.5 20.5h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 11.25h2.5M17 14.25h2.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 5.5H7.75L10 12 8.75 15.25 10.5 20.5h-6a2 2 0 0 1-2-2z'/><path d='M21.5 5.5h-5.25L14.25 11l1 3.5-1.75 6h6a2 2 0 0 0 2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 5.5H7.75L10 12 8.75 15.25 10.5 20.5h-6a2 2 0 0 1-2-2z'/><path d='M21.5 5.5h-5.25L14.25 11l1 3.5-1.75 6h6a2 2 0 0 0 2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 5.5H7.75L10 12 8.75 15.25 10.5 20.5h-6a2 2 0 0 1-2-2z'/><path d='M21.5 5.5h-5.25L14.25 11l1 3.5-1.75 6h6a2 2 0 0 0 2-2z'/><path d='M4.75 11.25h2.5M17 14.25h2.5'/><path d='M10.5 20.5h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
