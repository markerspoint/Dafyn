<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25c3.5-1.75 10.5-1.75 14 0v5.25a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z'/><path d='M5 8.5c-1.5 0-2.5 1-2.5 2.75S3.5 15.5 6 16.25M19 8.5c1.5 0 2.5 1 2.5 2.75s-1 4.25-3.5 5'/><path d='M8.5 10.75h7M9 14h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 10.75h7M9 14h6' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25c3.5-1.75 10.5-1.75 14 0v5.25a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5c-1.5 0-2.5 1-2.5 2.75S3.5 15.5 6 16.25M19 8.5c1.5 0 2.5 1 2.5 2.75s-1 4.25-3.5 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 8.25c3.5-1.75 10.5-1.75 14 0v5.25a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25c3.5-1.75 10.5-1.75 14 0v5.25a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z'/><path d='M5 8.5c-1.5 0-2.5 1-2.5 2.75S3.5 15.5 6 16.25M19 8.5c1.5 0 2.5 1 2.5 2.75s-1 4.25-3.5 5'/><path d='M8.5 10.75h7M9 14h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
