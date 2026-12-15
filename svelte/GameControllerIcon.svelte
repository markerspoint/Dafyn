<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6h8a5 5 0 0 1 4.9 4l.85 4.4a3 3 0 0 1-5.15 2.6L15 15.5H9l-1.6 1.5a3 3 0 0 1-5.15-2.6L3.1 10A5 5 0 0 1 8 6z'/><path d='M8 9.25v3.5M6.25 11h3.5M15.5 10h0M17.5 12h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 9.25v3.5M6.25 11h3.5M15.5 10h0M17.5 12h0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6h8a5 5 0 0 1 4.9 4l.85 4.4a3 3 0 0 1-5.15 2.6L15 15.5H9l-1.6 1.5a3 3 0 0 1-5.15-2.6L3.1 10A5 5 0 0 1 8 6z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 6h8a5 5 0 0 1 4.9 4l.85 4.4a3 3 0 0 1-5.15 2.6L15 15.5H9l-1.6 1.5a3 3 0 0 1-5.15-2.6L3.1 10A5 5 0 0 1 8 6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6h8a5 5 0 0 1 4.9 4l.85 4.4a3 3 0 0 1-5.15 2.6L15 15.5H9l-1.6 1.5a3 3 0 0 1-5.15-2.6L3.1 10A5 5 0 0 1 8 6z'/><path d='M8 9.25v3.5M6.25 11h3.5M15.5 10h0M17.5 12h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
