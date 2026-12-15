<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.22z'/><path d='M14.36 3.5v2.83a1.89 1.89 0 0 0 1.89 1.89h2.83'/><path d='M4.92 11.53h14.17M4.92 15.78h14.17M10.58 11.53V20.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M14.36 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.22z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 3.5v2.83a1.89 1.89 0 0 0 1.89 1.89h2.83z' fill='black'/><path d='M7.04 11.53h9.92M7.04 15.78h9.92M10.58 11.53v7.08'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.22z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.36 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 3.5H8.22a3.31 3.31 0 0 0 -3.31 3.31v10.39A3.31 3.31 0 0 0 8.22 20.5h7.56a3.31 3.31 0 0 0 3.31 -3.31V8.22z'/><path d='M14.36 3.5v2.83a1.89 1.89 0 0 0 1.89 1.89h2.83'/><path d='M4.92 11.53h14.17M4.92 15.78h14.17M10.58 11.53V20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
