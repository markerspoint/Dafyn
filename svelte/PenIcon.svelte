<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 4.75a2.25 2.25 0 0 1 4.5 0V15.5l-1.25 3.75a1 1 0 0 1-2 0L9.75 15.5z' transform='rotate(45 12 12)'/><path d='M9.75 13h4.5' transform='rotate(45 12 12)'/><path d='M14.25 4.25H15a1 1 0 0 1 1 1v5' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 13h4.5' stroke-width='1.6' transform='rotate(45 12 12)'/><path d='M14.25 4.25H15a1 1 0 0 1 1 1v5' stroke-width='3.5' transform='rotate(45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 4.75a2.25 2.25 0 0 1 4.5 0V15.5l-1.25 3.75a1 1 0 0 1-2 0L9.75 15.5z' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 4.25H15a1 1 0 0 1 1 1v5' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.75 4.75a2.25 2.25 0 0 1 4.5 0V15.5l-1.25 3.75a1 1 0 0 1-2 0L9.75 15.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 4.75a2.25 2.25 0 0 1 4.5 0V15.5l-1.25 3.75a1 1 0 0 1-2 0L9.75 15.5z' transform='rotate(45 12 12)'/><path d='M9.75 13h4.5' transform='rotate(45 12 12)'/><path d='M14.25 4.25H15a1 1 0 0 1 1 1v5' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
