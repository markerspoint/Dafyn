<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='14' height='14.5' rx='3.5'/><path d='M16.75 10.75h3.75a1.25 1.25 0 0 1 0 2.5h-3.75'/><path d='M6.5 12.5l4-4M6.5 16.5l8-8M10.5 16.5l2.5-2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 12.5l4-4M6.5 16.5l8-8M10.5 16.5l2.5-2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='14' height='14.5' rx='3.5'/><rect x='16.25' y='10.75' width='5.5' height='2.5' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4.75' width='14' height='14.5' rx='3.5'/><rect x='16.25' y='10.75' width='5.5' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='14' height='14.5' rx='3.5'/><path d='M16.75 10.75h3.75a1.25 1.25 0 0 1 0 2.5h-3.75'/><path d='M6.5 12.5l4-4M6.5 16.5l8-8M10.5 16.5l2.5-2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
