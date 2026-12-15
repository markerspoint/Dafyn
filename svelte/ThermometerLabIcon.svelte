<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 15.5V4.75a1.75 1.75 0 0 1 3.5 0V15.5a3.5 3.5 0 1 1-3.5 0z' transform='rotate(35 12 12)'/><path d='M12 18.25V11' transform='rotate(35 12 12)'/><path d='M15.75 6.5h2.25M15.75 10h1.5' transform='rotate(35 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.75V9.5' stroke-width='1.4' transform='rotate(35 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 15.5V4.75a1.75 1.75 0 0 1 3.5 0V15.5a3.5 3.5 0 1 1-3.5 0z' transform='rotate(35 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.75 6.5h2.25M15.75 10h1.5' transform='rotate(35 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.25 15.5V4.75a1.75 1.75 0 0 1 3.5 0V15.5a3.5 3.5 0 1 1-3.5 0z' transform='rotate(35 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 15.5V4.75a1.75 1.75 0 0 1 3.5 0V15.5a3.5 3.5 0 1 1-3.5 0z' transform='rotate(35 12 12)'/><path d='M12 18.25V11' transform='rotate(35 12 12)'/><path d='M15.75 6.5h2.25M15.75 10h1.5' transform='rotate(35 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
