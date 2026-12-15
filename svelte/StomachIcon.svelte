<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 3.5h2.87v4.07c0 1.44 0.72 2.15 1.68 2.15 1.2 0 1.44 -1.44 2.39 -2.63 0.72 -0.96 1.68 -1.44 2.87 -1.44 1.92 0 3.11 1.92 3.11 4.55 0 5.51 -4.31 10.3 -10.3 10.3-3.11 0 -5.75 -1.92 -5.75 -4.79 0 -2.39 1.44 -4.31 3.11 -5.27z'/><path d='M7.57 15.71c1.2 1.44 3.11 1.92 5.03 1.44'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 15.71c1.2 1.44 3.11 1.92 5.03 1.44' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 3.5h2.87v4.07c0 1.44 0.72 2.15 1.68 2.15 1.2 0 1.44 -1.44 2.39 -2.63 0.72 -0.96 1.68 -1.44 2.87 -1.44 1.92 0 3.11 1.92 3.11 4.55 0 5.51 -4.31 10.3 -10.3 10.3-3.11 0 -5.75 -1.92 -5.75 -4.79 0 -2.39 1.44 -4.31 3.11 -5.27z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.09 3.5h2.87v4.07c0 1.44 0.72 2.15 1.68 2.15 1.2 0 1.44 -1.44 2.39 -2.63 0.72 -0.96 1.68 -1.44 2.87 -1.44 1.92 0 3.11 1.92 3.11 4.55 0 5.51 -4.31 10.3 -10.3 10.3-3.11 0 -5.75 -1.92 -5.75 -4.79 0 -2.39 1.44 -4.31 3.11 -5.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.09 3.5h2.87v4.07c0 1.44 0.72 2.15 1.68 2.15 1.2 0 1.44 -1.44 2.39 -2.63 0.72 -0.96 1.68 -1.44 2.87 -1.44 1.92 0 3.11 1.92 3.11 4.55 0 5.51 -4.31 10.3 -10.3 10.3-3.11 0 -5.75 -1.92 -5.75 -4.79 0 -2.39 1.44 -4.31 3.11 -5.27z'/><path d='M7.57 15.71c1.2 1.44 3.11 1.92 5.03 1.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
