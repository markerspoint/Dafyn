<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='14.17' rx='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.04 12.94c1.18 -2.83 2.6 -3.31 2.6 -1.65 0 1.42 -0.47 2.36 0.71 2.36s1.65 -2.12 2.83 -2.12 0.71 1.42 1.65 1.42h1.18'/><path d='M7.04 16.01h9.92'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.92' width='17' height='14.17' rx='3.31'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.04 12.94c1.18 -2.83 2.6 -3.31 2.6 -1.65 0 1.42 -0.47 2.36 0.71 2.36s1.65 -2.12 2.83 -2.12 0.71 1.42 1.65 1.42h1.18' stroke-width='1.6'/><path d='M7.04 16.01h9.92' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='14.17' rx='3.31'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.92' width='17' height='14.17' rx='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.92' width='17' height='14.17' rx='3.31'/><path d='M7.04 12.94c1.18 -2.83 2.6 -3.31 2.6 -1.65 0 1.42 -0.47 2.36 0.71 2.36s1.65 -2.12 2.83 -2.12 0.71 1.42 1.65 1.42h1.18'/><path d='M7.04 16.01h9.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
