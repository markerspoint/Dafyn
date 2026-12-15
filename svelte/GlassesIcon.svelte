<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='8.5' width='8' height='7.5' rx='3.5'/><rect x='13.5' y='8.5' width='8' height='7.5' rx='3.5'/><path d='M10.5 11c1-1 2-1 3 0'/><path d='M5.25 12a2 2 0 0 1 1.5-1.5M16.25 12a2 2 0 0 1 1.5-1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 12a2 2 0 0 1 1.5-1.5M16.25 12a2 2 0 0 1 1.5-1.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='8.5' width='8' height='7.5' rx='3.5'/><rect x='13.5' y='8.5' width='8' height='7.5' rx='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 11c1-1 2-1 3 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='8.5' width='8' height='7.5' rx='3.5'/><rect x='13.5' y='8.5' width='8' height='7.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='8.5' width='8' height='7.5' rx='3.5'/><rect x='13.5' y='8.5' width='8' height='7.5' rx='3.5'/><path d='M10.5 11c1-1 2-1 3 0'/><path d='M5.25 12a2 2 0 0 1 1.5-1.5M16.25 12a2 2 0 0 1 1.5-1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
