<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.23c0 -2.39 1.44 -4.31 3.11 -5.27L7.81 6.61l1.92 1.44 1.2 -2.87 1.92 2.15 1.68 -2.63 1.2 2.87 2.15 -1.44 0.24 2.87 2.15 0.72-1.2 2.15 1.44 1.68-1.68 1.2c0.24 1.2 0 2.39 -0.72 3.35H5.42a1.92 1.92 0 0 1 -1.92 -1.92z'/><path d='M6.85 13.07v0.01'/><path d='M8.29 17.86v1.44M15.47 17.86v1.44'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.2 9.96c-0.72 1.92 -0.72 4.31 0.24 6.94' stroke-width='1.5'/><path d='M6.85 13.07v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.23c0 -2.39 1.44 -4.31 3.11 -5.27L7.81 6.61l1.92 1.44 1.2 -2.87 1.92 2.15 1.68 -2.63 1.2 2.87 2.15 -1.44 0.24 2.87 2.15 0.72-1.2 2.15 1.44 1.68-1.68 1.2c0.24 1.2 0 2.39 -0.72 3.35H5.42a1.92 1.92 0 0 1 -1.92 -1.92z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.29 17.86v1.44M15.47 17.86v1.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15.23c0 -2.39 1.44 -4.31 3.11 -5.27L7.81 6.61l1.92 1.44 1.2 -2.87 1.92 2.15 1.68 -2.63 1.2 2.87 2.15 -1.44 0.24 2.87 2.15 0.72-1.2 2.15 1.44 1.68-1.68 1.2c0.24 1.2 0 2.39 -0.72 3.35H5.42a1.92 1.92 0 0 1 -1.92 -1.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.23c0 -2.39 1.44 -4.31 3.11 -5.27L7.81 6.61l1.92 1.44 1.2 -2.87 1.92 2.15 1.68 -2.63 1.2 2.87 2.15 -1.44 0.24 2.87 2.15 0.72-1.2 2.15 1.44 1.68-1.68 1.2c0.24 1.2 0 2.39 -0.72 3.35H5.42a1.92 1.92 0 0 1 -1.92 -1.92z'/><path d='M6.85 13.07v0.01'/><path d='M8.29 17.86v1.44M15.47 17.86v1.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
