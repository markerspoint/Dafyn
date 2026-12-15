<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5v9H9z' transform='rotate(45 12 12)'/><path d='M10 14.5l.75 2.75h2.5l.75-2.75' transform='rotate(45 12 12)'/><path d='M11 17.25v1.5a1 1 0 0 0 2 0v-1.5' transform='rotate(45 12 12)'/><path d='M9 8.25h6' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 8.25h6' stroke-width='1.6' transform='rotate(45 12 12)'/><path d='M9.5 14.5h5' stroke-width='1.5' transform='rotate(45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5v9H9z' transform='rotate(45 12 12)'/><path d='M10 14.5h4l-.75 2.75h-2.5z' transform='rotate(45 12 12)'/><path d='M11 17.25h2v1.5a1 1 0 0 1-2 0z' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5v9H9z' transform='rotate(45 12 12)'/><path d='M10 14.5h4l-.75 2.75h-2.5z' transform='rotate(45 12 12)'/><path d='M11 17.25h2v1.5a1 1 0 0 1-2 0z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5v9H9z' transform='rotate(45 12 12)'/><path d='M10 14.5l.75 2.75h2.5l.75-2.75' transform='rotate(45 12 12)'/><path d='M11 17.25v1.5a1 1 0 0 0 2 0v-1.5' transform='rotate(45 12 12)'/><path d='M9 8.25h6' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
