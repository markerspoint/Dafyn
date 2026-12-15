<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13a2.5 2.5 0 0 1 2.5 2.75l-.7 7.25a3 3 0 0 1-3 2.75H6.7a3 3 0 0 1-3-2.75L3 10.75A2.5 2.5 0 0 1 5.5 8z'/><path d='M9 8V6a2.5 2.5 0 0 1 2.5-2.5h1A2.5 2.5 0 0 1 15 6v2'/><path d='M12 11.5v5M9.5 14h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.5v5M9.5 14h5' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13a2.5 2.5 0 0 1 2.5 2.75l-.7 7.25a3 3 0 0 1-3 2.75H6.7a3 3 0 0 1-3-2.75L3 10.75A2.5 2.5 0 0 1 5.5 8z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 8V6a2.5 2.5 0 0 1 2.5-2.5h1A2.5 2.5 0 0 1 15 6v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 8h13a2.5 2.5 0 0 1 2.5 2.75l-.7 7.25a3 3 0 0 1-3 2.75H6.7a3 3 0 0 1-3-2.75L3 10.75A2.5 2.5 0 0 1 5.5 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13a2.5 2.5 0 0 1 2.5 2.75l-.7 7.25a3 3 0 0 1-3 2.75H6.7a3 3 0 0 1-3-2.75L3 10.75A2.5 2.5 0 0 1 5.5 8z'/><path d='M9 8V6a2.5 2.5 0 0 1 2.5-2.5h1A2.5 2.5 0 0 1 15 6v2'/><path d='M12 11.5v5M9.5 14h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
