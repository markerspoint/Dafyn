<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><path d='M6.5 13.5v-3.5A1.5 1.5 0 0 1 8 8.5h7a1.5 1.5 0 0 1 1.5 1.5v3.5'/><path d='M12.5 8.5V5a1 1 0 0 1 1-1h.75a1 1 0 0 1 1 1v3.5'/><path d='M9 11h2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 11h2'/><path d='M4 13.5h16' stroke-width='1.5'/><path d='M11.5 8.5h4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><rect x='6.5' y='8.5' width='10' height='5' rx='1.5'/><rect x='12' y='4' width='3' height='4.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><rect x='6.5' y='8.5' width='10' height='5' rx='1.5'/><rect x='12' y='4' width='3' height='4.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13.5h18.5l-2.05 5.05a2 2 0 0 1-1.85 1.45H6.65a2 2 0 0 1-1.85-1.45z'/><path d='M6.5 13.5v-3.5A1.5 1.5 0 0 1 8 8.5h7a1.5 1.5 0 0 1 1.5 1.5v3.5'/><path d='M12.5 8.5V5a1 1 0 0 1 1-1h.75a1 1 0 0 1 1 1v3.5'/><path d='M9 11h2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
