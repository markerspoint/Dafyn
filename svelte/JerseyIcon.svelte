<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5 4.1 5.4a1.5 1.5 0 0 0-.9 1.65l.65 3.55a1 1 0 0 0 1.15.8L7 11.1v8.4A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-8.4l2 .3a1 1 0 0 0 1.15-.8l.65-3.55a1.5 1.5 0 0 0-.9-1.65L15.5 3.5c-.5 1.45-1.9 2.5-3.5 2.5S9 4.95 8.5 3.5z'/><path d='M10.25 10.75h3.5l-2.25 5.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10.75h3.5l-2.25 5.75' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5 4.1 5.4a1.5 1.5 0 0 0-.9 1.65l.65 3.55a1 1 0 0 0 1.15.8L7 11.1v8.4A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-8.4l2 .3a1 1 0 0 0 1.15-.8l.65-3.55a1.5 1.5 0 0 0-.9-1.65L15.5 3.5c-.5 1.45-1.9 2.5-3.5 2.5S9 4.95 8.5 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.5 3.5 4.1 5.4a1.5 1.5 0 0 0-.9 1.65l.65 3.55a1 1 0 0 0 1.15.8L7 11.1v8.4A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-8.4l2 .3a1 1 0 0 0 1.15-.8l.65-3.55a1.5 1.5 0 0 0-.9-1.65L15.5 3.5c-.5 1.45-1.9 2.5-3.5 2.5S9 4.95 8.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5 4.1 5.4a1.5 1.5 0 0 0-.9 1.65l.65 3.55a1 1 0 0 0 1.15.8L7 11.1v8.4A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-8.4l2 .3a1 1 0 0 0 1.15-.8l.65-3.55a1.5 1.5 0 0 0-.9-1.65L15.5 3.5c-.5 1.45-1.9 2.5-3.5 2.5S9 4.95 8.5 3.5z'/><path d='M10.25 10.75h3.5l-2.25 5.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
