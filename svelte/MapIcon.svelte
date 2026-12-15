<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6c0-.65.4-1.2 1-1.4l3.7-1.25a3 3 0 0 1 1.9 0l3.8 1.3a3 3 0 0 0 1.9 0l2.65-.9a1.5 1.5 0 0 1 2 1.4v11.65c0 .65-.4 1.2-1 1.4l-3.7 1.25a3 3 0 0 1-1.9 0l-3.8-1.3a3 3 0 0 0-1.9 0l-2.65.9a1.5 1.5 0 0 1-2-1.4z'/><path d='M9.15 3.85v15.4M14.85 4.75v15.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.15 4.5v14.25M14.85 5.25v14.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6c0-.65.4-1.2 1-1.4l3.7-1.25a3 3 0 0 1 1.9 0l3.8 1.3a3 3 0 0 0 1.9 0l2.65-.9a1.5 1.5 0 0 1 2 1.4v11.65c0 .65-.4 1.2-1 1.4l-3.7 1.25a3 3 0 0 1-1.9 0l-3.8-1.3a3 3 0 0 0-1.9 0l-2.65.9a1.5 1.5 0 0 1-2-1.4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.6c0-.65.4-1.2 1-1.4l3.7-1.25a3 3 0 0 1 1.9 0l3.8 1.3a3 3 0 0 0 1.9 0l2.65-.9a1.5 1.5 0 0 1 2 1.4v11.65c0 .65-.4 1.2-1 1.4l-3.7 1.25a3 3 0 0 1-1.9 0l-3.8-1.3a3 3 0 0 0-1.9 0l-2.65.9a1.5 1.5 0 0 1-2-1.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6c0-.65.4-1.2 1-1.4l3.7-1.25a3 3 0 0 1 1.9 0l3.8 1.3a3 3 0 0 0 1.9 0l2.65-.9a1.5 1.5 0 0 1 2 1.4v11.65c0 .65-.4 1.2-1 1.4l-3.7 1.25a3 3 0 0 1-1.9 0l-3.8-1.3a3 3 0 0 0-1.9 0l-2.65.9a1.5 1.5 0 0 1-2-1.4z'/><path d='M9.15 3.85v15.4M14.85 4.75v15.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
