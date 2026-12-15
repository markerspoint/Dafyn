<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='8.5' width='13.5' height='12' rx='3.5'/><path d='M7 8.5V6.75A3.25 3.25 0 0 1 10.25 3.5h7.5A3.25 3.25 0 0 1 21 6.75v6.5a3.25 3.25 0 0 1-3.25 3.25H16.5'/><path d='M7 13h5.5M7 16.5h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 13h5.5M7 16.5h5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='8.5' width='13.5' height='12' rx='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 8.5V6.75A3.25 3.25 0 0 1 10.25 3.5h7.5A3.25 3.25 0 0 1 21 6.75v6.5a3.25 3.25 0 0 1-3.25 3.25H16.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='8.5' width='13.5' height='12' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='8.5' width='13.5' height='12' rx='3.5'/><path d='M7 8.5V6.75A3.25 3.25 0 0 1 10.25 3.5h7.5A3.25 3.25 0 0 1 21 6.75v6.5a3.25 3.25 0 0 1-3.25 3.25H16.5'/><path d='M7 13h5.5M7 16.5h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
