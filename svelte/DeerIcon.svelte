<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10.75a4 4 0 0 1 8 0c0 3.75-1.75 9.75-4 9.75s-4-6-4-9.75z'/><path d='M8.1 10 4.6 9.1a1 1 0 0 0-.85 1.75l4.5 2.4M15.9 10l3.5-.9a1 1 0 0 1 .85 1.75l-4.5 2.4'/><path d='M11.5 17.75h1'/><path d='M10.25 12v0.01M13.75 12v0.01'/><path d='M9.75 7.25C8.25 5.75 7.5 4.25 7.5 2.75M8.25 5.25 5.75 4.5M14.25 7.25c1.5-1.5 2.25-3 2.25-4.5M15.75 5.25l2.5-.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 17.75h1'/><path d='M10.25 12v0.01M13.75 12v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10.75a4 4 0 0 1 8 0c0 3.75-1.75 9.75-4 9.75s-4-6-4-9.75z'/><path d='M8.25 10 4.6 9.1a1 1 0 0 0-.85 1.75L8.5 13.5z'/><path d='M15.75 10l3.65-.9a1 1 0 0 1 .85 1.75L15.5 13.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 7.25C8.25 5.75 7.5 4.25 7.5 2.75M8.25 5.25 5.75 4.5M14.25 7.25c1.5-1.5 2.25-3 2.25-4.5M15.75 5.25l2.5-.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 10.75a4 4 0 0 1 8 0c0 3.75-1.75 9.75-4 9.75s-4-6-4-9.75z'/><path d='M8.25 10 4.6 9.1a1 1 0 0 0-.85 1.75L8.5 13.5z'/><path d='M15.75 10l3.65-.9a1 1 0 0 1 .85 1.75L15.5 13.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10.75a4 4 0 0 1 8 0c0 3.75-1.75 9.75-4 9.75s-4-6-4-9.75z'/><path d='M8.1 10 4.6 9.1a1 1 0 0 0-.85 1.75l4.5 2.4M15.9 10l3.5-.9a1 1 0 0 1 .85 1.75l-4.5 2.4'/><path d='M11.5 17.75h1'/><path d='M10.25 12v0.01M13.75 12v0.01'/><path d='M9.75 7.25C8.25 5.75 7.5 4.25 7.5 2.75M8.25 5.25 5.75 4.5M14.25 7.25c1.5-1.5 2.25-3 2.25-4.5M15.75 5.25l2.5-.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
