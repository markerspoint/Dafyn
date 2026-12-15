<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13h19l-2.4 5.2a2 2 0 0 1-1.8 1.3H6.7a2 2 0 0 1-1.8-1.3z'/><path d='M6.5 13V9.75A1.75 1.75 0 0 1 8.25 8h3.6a1.5 1.5 0 0 1 1.25.65L16 13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13h17' stroke-width='1.5'/><path d='M9 10.5h2.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13h19l-2.4 5.2a2 2 0 0 1-1.8 1.3H6.7a2 2 0 0 1-1.8-1.3z'/><path d='M6.5 13V9.75A1.75 1.75 0 0 1 8.25 8h3.6a1.5 1.5 0 0 1 1.25.65L16 13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 13h19l-2.4 5.2a2 2 0 0 1-1.8 1.3H6.7a2 2 0 0 1-1.8-1.3z'/><path d='M6.5 13V9.75A1.75 1.75 0 0 1 8.25 8h3.6a1.5 1.5 0 0 1 1.25.65L16 13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13h19l-2.4 5.2a2 2 0 0 1-1.8 1.3H6.7a2 2 0 0 1-1.8-1.3z'/><path d='M6.5 13V9.75A1.75 1.75 0 0 1 8.25 8h3.6a1.5 1.5 0 0 1 1.25.65L16 13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
