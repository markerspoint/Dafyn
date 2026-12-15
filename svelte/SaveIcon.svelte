<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7a3.5 3.5 0 0 1 3.5-3.5h8.6a2 2 0 0 1 1.4.6l2.9 2.9a2 2 0 0 1 .6 1.4V17a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17z'/><path d='M7.5 20.5v-4a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5v4'/><path d='M8 3.5v2.75a1.25 1.25 0 0 0 1.25 1.25h4.5A1.25 1.25 0 0 0 15 6.25V3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 20.5v-4a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5v4z' fill='black'/><path d='M8 3.5v2.75a1.25 1.25 0 0 0 1.25 1.25h4.5A1.25 1.25 0 0 0 15 6.25V3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7a3.5 3.5 0 0 1 3.5-3.5h8.6a2 2 0 0 1 1.4.6l2.9 2.9a2 2 0 0 1 .6 1.4V17a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7a3.5 3.5 0 0 1 3.5-3.5h8.6a2 2 0 0 1 1.4.6l2.9 2.9a2 2 0 0 1 .6 1.4V17a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7a3.5 3.5 0 0 1 3.5-3.5h8.6a2 2 0 0 1 1.4.6l2.9 2.9a2 2 0 0 1 .6 1.4V17a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17z'/><path d='M7.5 20.5v-4a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5v4'/><path d='M8 3.5v2.75a1.25 1.25 0 0 0 1.25 1.25h4.5A1.25 1.25 0 0 0 15 6.25V3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
