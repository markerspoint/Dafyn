<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4 19.6 7.2a1.75 1.75 0 0 1 1.4 1.7v1.7a1.75 1.75 0 0 1-1.4 1.7L5 15.5z'/><path d='M10 5.1V14.51M15 6.19V13.51'/><path d='M4.5 3v18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 5.1V14.51M15 6.19V13.51' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4 19.6 7.2a1.75 1.75 0 0 1 1.4 1.7v1.7a1.75 1.75 0 0 1-1.4 1.7L5 15.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3v18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 4 19.6 7.2a1.75 1.75 0 0 1 1.4 1.7v1.7a1.75 1.75 0 0 1-1.4 1.7L5 15.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4 19.6 7.2a1.75 1.75 0 0 1 1.4 1.7v1.7a1.75 1.75 0 0 1-1.4 1.7L5 15.5z'/><path d='M10 5.1V14.51M15 6.19V13.51'/><path d='M4.5 3v18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
