<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><path d='M4.75 13.5v-3A1.5 1.5 0 0 1 6.25 9h11.5a1.5 1.5 0 0 1 1.5 1.5v3'/><path d='M8 9V6a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 6v3'/><path d='M7.75 11.25h1M11.5 11.25h1M15.25 11.25h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 11.25h1M11.5 11.25h1M15.25 11.25h1'/><path d='M4 13.5h16M6 9h12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><rect x='4.75' y='9' width='14.5' height='4.5' rx='1.5'/><rect x='8' y='4.5' width='8' height='4.5' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><rect x='4.75' y='9' width='14.5' height='4.5' rx='1.5'/><rect x='8' y='4.5' width='8' height='4.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><path d='M4.75 13.5v-3A1.5 1.5 0 0 1 6.25 9h11.5a1.5 1.5 0 0 1 1.5 1.5v3'/><path d='M8 9V6a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 6v3'/><path d='M7.75 11.25h1M11.5 11.25h1M15.25 11.25h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
