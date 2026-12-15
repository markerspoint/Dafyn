<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v9.5h-6.5z' transform='rotate(45 12 12)'/><path d='M9.5 14.75h5v1.5l-1.25 2-2.75 1.25v-1.75l-1-1.5z' transform='rotate(45 12 12)'/><path d='M3.5 21h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 13.6h6' transform='rotate(45 12 12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v9.5h-6.5z' transform='rotate(45 12 12)'/><path d='M9.5 14.75h5v1.5l-1.25 2-2.75 1.25v-1.75l-1-1.5z' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 21h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.75 3a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v9.5h-6.5z' transform='rotate(45 12 12)'/><path d='M9.5 14.75h5v1.5l-1.25 2-2.75 1.25v-1.75l-1-1.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v9.5h-6.5z' transform='rotate(45 12 12)'/><path d='M9.5 14.75h5v1.5l-1.25 2-2.75 1.25v-1.75l-1-1.5z' transform='rotate(45 12 12)'/><path d='M3.5 21h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
