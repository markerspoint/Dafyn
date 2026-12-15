<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0 1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 12z'/><path d='M9 13.5v4.75A2.75 2.75 0 0 0 11.75 21h.5A2.75 2.75 0 0 0 15 18.25V13.5'/><circle cx='9' cy='8.5' r='1.25'/><circle cx='14.75' cy='9.25' r='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='8.5' r='1.25' fill='black'/><circle cx='14.75' cy='9.25' r='1' fill='black'/><path d='M8 13.5h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0 1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 12z'/><path d='M9 13.5v4.75A2.75 2.75 0 0 0 11.75 21h.5A2.75 2.75 0 0 0 15 18.25V13.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0 1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 12z'/><path d='M9 13.5v4.75A2.75 2.75 0 0 0 11.75 21h.5A2.75 2.75 0 0 0 15 18.25V13.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0 1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 12z'/><path d='M9 13.5v4.75A2.75 2.75 0 0 0 11.75 21h.5A2.75 2.75 0 0 0 15 18.25V13.5'/><circle cx='9' cy='8.5' r='1.25'/><circle cx='14.75' cy='9.25' r='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
