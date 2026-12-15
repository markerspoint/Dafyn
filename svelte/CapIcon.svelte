<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 15.5V14a7.25 7.25 0 0 1 14.5 0v1.5z'/><path d='M10.5 15.5h8.25c1.5 0 2.75.6 2.75 1.6 0 .9-.9 1.4-2 1.4h-9z'/><path d='M10.5 6.75c-1.25 2-1.75 5-1.75 8.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.75c-1.25 2-1.75 5-1.75 8.75' stroke-width='1.5'/><path d='M2.5 15.5h15.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 15.5V14a7.25 7.25 0 0 1 14.5 0v1.5z'/><path d='M10.5 15.5h8.25c1.5 0 2.75.6 2.75 1.6 0 .9-.9 1.4-2 1.4h-9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 15.5V14a7.25 7.25 0 0 1 14.5 0v1.5z'/><path d='M10.5 15.5h8.25c1.5 0 2.75.6 2.75 1.6 0 .9-.9 1.4-2 1.4h-9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 15.5V14a7.25 7.25 0 0 1 14.5 0v1.5z'/><path d='M10.5 15.5h8.25c1.5 0 2.75.6 2.75 1.6 0 .9-.9 1.4-2 1.4h-9z'/><path d='M10.5 6.75c-1.25 2-1.75 5-1.75 8.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
