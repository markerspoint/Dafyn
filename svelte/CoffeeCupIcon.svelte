<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4.25 8.75 2.75h6.5l.75 1.5'/><rect x='4.75' y='4.25' width='14.5' height='3.75' rx='1.875'/><path d='M6 8l1.3 11.1a2 2 0 0 0 2 1.65h5.4a2 2 0 0 0 2-1.65L18 8'/><path d='M6.5 11.75h11M6.9 15.5h10.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13' stroke-width='1.5'/><path d='M6.5 11.75h11M6.9 15.5h10.2' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4.25 8.75 2.75h6.5l.75 1.5z'/><rect x='4.75' y='4.25' width='14.5' height='3.75' rx='1.875'/><path d='M6 8h12l-1.3 11.1a2 2 0 0 1-2 1.65H9.3a2 2 0 0 1-2-1.65z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 4.25 8.75 2.75h6.5l.75 1.5z'/><rect x='4.75' y='4.25' width='14.5' height='3.75' rx='1.875'/><path d='M6 8h12l-1.3 11.1a2 2 0 0 1-2 1.65H9.3a2 2 0 0 1-2-1.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4.25 8.75 2.75h6.5l.75 1.5'/><rect x='4.75' y='4.25' width='14.5' height='3.75' rx='1.875'/><path d='M6 8l1.3 11.1a2 2 0 0 0 2 1.65h5.4a2 2 0 0 0 2-1.65L18 8'/><path d='M6.5 11.75h11M6.9 15.5h10.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
