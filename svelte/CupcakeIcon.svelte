<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12.5h14l-1.6 6.6a1.75 1.75 0 0 1-1.7 1.4H8.3a1.75 1.75 0 0 1-1.7-1.4z'/><path d='M4.75 12.5a3 3 0 0 1 1.75-5.5 5.75 5.75 0 0 1 11 0 3 3 0 0 1 1.75 5.5z'/><path d='M10 15.5v2M14 15.5v2'/><path d='M12 4.25V2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5h18' stroke-width='1.5'/><path d='M10 15.5v2M14 15.5v2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12.5h14l-1.6 6.6a1.75 1.75 0 0 1-1.7 1.4H8.3a1.75 1.75 0 0 1-1.7-1.4z'/><path d='M4.75 12.5a3 3 0 0 1 1.75-5.5 5.75 5.75 0 0 1 11 0 3 3 0 0 1 1.75 5.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 12.5h14l-1.6 6.6a1.75 1.75 0 0 1-1.7 1.4H8.3a1.75 1.75 0 0 1-1.7-1.4z'/><path d='M4.75 12.5a3 3 0 0 1 1.75-5.5 5.75 5.75 0 0 1 11 0 3 3 0 0 1 1.75 5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12.5h14l-1.6 6.6a1.75 1.75 0 0 1-1.7 1.4H8.3a1.75 1.75 0 0 1-1.7-1.4z'/><path d='M4.75 12.5a3 3 0 0 1 1.75-5.5 5.75 5.75 0 0 1 11 0 3 3 0 0 1 1.75 5.5z'/><path d='M10 15.5v2M14 15.5v2'/><path d='M12 4.25V2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
