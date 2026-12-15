<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.25c0-.6.3-1.2.8-1.55l6.05-4.4a2 2 0 0 1 2.3 0l6.05 4.4c.5.35.8.95.8 1.55V14.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5z'/><path d='M10.25 16v-2.5a1.75 1.75 0 0 1 3.5 0V16'/><path d='M5.5 16v4.5M18.5 16v4.5M10.25 16 8.25 20.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4 10.25c0-.6.3-1.2.8-1.55l6.05-4.4a2 2 0 0 1 2.3 0l6.05 4.4c.5.35.8.95.8 1.55V14.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 17v-3.5a1.75 1.75 0 0 1 3.5 0V17z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.25c0-.6.3-1.2.8-1.55l6.05-4.4a2 2 0 0 1 2.3 0l6.05 4.4c.5.35.8.95.8 1.55V14.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 16v4.5M18.5 16v4.5M10.25 16 8.25 20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 10.25c0-.6.3-1.2.8-1.55l6.05-4.4a2 2 0 0 1 2.3 0l6.05 4.4c.5.35.8.95.8 1.55V14.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.25c0-.6.3-1.2.8-1.55l6.05-4.4a2 2 0 0 1 2.3 0l6.05 4.4c.5.35.8.95.8 1.55V14.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5z'/><path d='M10.25 16v-2.5a1.75 1.75 0 0 1 3.5 0V16'/><path d='M5.5 16v4.5M18.5 16v4.5M10.25 16 8.25 20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
