<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5 4.75 5.1A2.5 2.5 0 0 0 3.2 7.2L2.75 13a1 1 0 0 0 1 1.1h1.9a1 1 0 0 0 1-.85L7.5 10v9.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5V10l.85 3.25a1 1 0 0 0 1 .85h1.9a1 1 0 0 0 1-1.1l-.45-5.8a2.5 2.5 0 0 0-1.55-2.1L15.25 3.5z'/><path d='M8.75 3.5 12 10l3.25-6.5M7.5 14.75h9M11 14.75l-1 3.5M13 14.75l1 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5 12 10l3.25-6.5M7.5 14.75h9M11 14.75l-1 3.5M13 14.75l1 3.5' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5 4.75 5.1A2.5 2.5 0 0 0 3.2 7.2L2.75 13a1 1 0 0 0 1 1.1h1.9a1 1 0 0 0 1-.85L7.5 10v9.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5V10l.85 3.25a1 1 0 0 0 1 .85h1.9a1 1 0 0 0 1-1.1l-.45-5.8a2.5 2.5 0 0 0-1.55-2.1L15.25 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.75 3.5 4.75 5.1A2.5 2.5 0 0 0 3.2 7.2L2.75 13a1 1 0 0 0 1 1.1h1.9a1 1 0 0 0 1-.85L7.5 10v9.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5V10l.85 3.25a1 1 0 0 0 1 .85h1.9a1 1 0 0 0 1-1.1l-.45-5.8a2.5 2.5 0 0 0-1.55-2.1L15.25 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5 4.75 5.1A2.5 2.5 0 0 0 3.2 7.2L2.75 13a1 1 0 0 0 1 1.1h1.9a1 1 0 0 0 1-.85L7.5 10v9.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5V10l.85 3.25a1 1 0 0 0 1 .85h1.9a1 1 0 0 0 1-1.1l-.45-5.8a2.5 2.5 0 0 0-1.55-2.1L15.25 3.5z'/><path d='M8.75 3.5 12 10l3.25-6.5M7.5 14.75h9M11 14.75l-1 3.5M13 14.75l1 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
