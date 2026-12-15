<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.16 6.34A2.5 2.5 0 0 1 10.66 3.84h1A2.5 2.5 0 0 1 14.16 6.34v9H8.16z' transform='rotate(45 11.16 12.84)'/><path d='M9.16 15.34l0.75 2.75h2.5l0.75 -2.75' transform='rotate(45 11.16 12.84)'/><path d='M10.16 18.09v1.5a1 1 0 0 0 2 0v-1.5' transform='rotate(45 11.16 12.84)'/><path d='M8.16 9.09h6' transform='rotate(45 11.16 12.84)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.16 9.09h6' stroke-width='1.6' transform='rotate(45 11.16 12.84)'/><path d='M8.66 15.34h5' stroke-width='1.5' transform='rotate(45 11.16 12.84)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.16 6.34A2.5 2.5 0 0 1 10.66 3.84h1A2.5 2.5 0 0 1 14.16 6.34v9H8.16z' transform='rotate(45 11.16 12.84)'/><path d='M9.16 15.34h4l-0.75 2.75h-2.5z' transform='rotate(45 11.16 12.84)'/><path d='M10.16 18.09h2v1.5a1 1 0 0 1 -2 0z' transform='rotate(45 11.16 12.84)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.16 6.34A2.5 2.5 0 0 1 10.66 3.84h1A2.5 2.5 0 0 1 14.16 6.34v9H8.16z' transform='rotate(45 11.16 12.84)'/><path d='M9.16 15.34h4l-0.75 2.75h-2.5z' transform='rotate(45 11.16 12.84)'/><path d='M10.16 18.09h2v1.5a1 1 0 0 1 -2 0z' transform='rotate(45 11.16 12.84)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.16 6.34A2.5 2.5 0 0 1 10.66 3.84h1A2.5 2.5 0 0 1 14.16 6.34v9H8.16z' transform='rotate(45 11.16 12.84)'/><path d='M9.16 15.34l0.75 2.75h2.5l0.75 -2.75' transform='rotate(45 11.16 12.84)'/><path d='M10.16 18.09v1.5a1 1 0 0 0 2 0v-1.5' transform='rotate(45 11.16 12.84)'/><path d='M8.16 9.09h6' transform='rotate(45 11.16 12.84)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
