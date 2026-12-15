<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 2.75H8.25a3.75 3.75 0 0 0-3.75 3.75v11a3.75 3.75 0 0 0 3.75 3.75H19.5z'/><path d='M19.5 17H8.25a2.125 2.125 0 0 0 0 4.25'/><path d='M11 5.75h3.5M11.5 6v2.5L9.5 12.5h6.5l-2-4V6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20 17H8.25a2.125 2.125 0 0 0 0 4.25' stroke-width='1.6'/><path d='M11.5 6v2.5L9.5 12.5h6.5l-2-4V6z' fill='black'/><path d='M11 5.75h3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 2.75H8.25a3.75 3.75 0 0 0-3.75 3.75v11a3.75 3.75 0 0 0 3.75 3.75H19.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.5 2.75H8.25a3.75 3.75 0 0 0-3.75 3.75v11a3.75 3.75 0 0 0 3.75 3.75H19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 2.75H8.25a3.75 3.75 0 0 0-3.75 3.75v11a3.75 3.75 0 0 0 3.75 3.75H19.5z'/><path d='M19.5 17H8.25a2.125 2.125 0 0 0 0 4.25'/><path d='M11 5.75h3.5M11.5 6v2.5L9.5 12.5h6.5l-2-4V6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
