<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 12c-1.53 -3.45 -4.4 -5.51 -7.66 -5.51-2.87 0 -5.17 1.53 -6.7 3.69L3.5 8.17v7.66L6.13 13.82c1.53 2.15 3.83 3.69 6.7 3.69 3.26 0 6.13 -2.06 7.66 -5.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.92 9.37c-0.72 1.68 -0.72 3.59 0 5.27'/><path d='M15.95 11.28v0.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M20.5 12c-1.53 -3.45 -4.4 -5.51 -7.66 -5.51-2.87 0 -5.17 1.53 -6.7 3.69L3.5 8.17v7.66L6.13 13.82c1.53 2.15 3.83 3.69 6.7 3.69 3.26 0 6.13 -2.06 7.66 -5.51z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.92 9.37c-0.72 1.68 -0.72 3.59 0 5.27'/><path d='M15.95 11.28v0.24'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 12c-1.53 -3.45 -4.4 -5.51 -7.66 -5.51-2.87 0 -5.17 1.53 -6.7 3.69L3.5 8.17v7.66L6.13 13.82c1.53 2.15 3.83 3.69 6.7 3.69 3.26 0 6.13 -2.06 7.66 -5.51z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.5 12c-1.53 -3.45 -4.4 -5.51 -7.66 -5.51-2.87 0 -5.17 1.53 -6.7 3.69L3.5 8.17v7.66L6.13 13.82c1.53 2.15 3.83 3.69 6.7 3.69 3.26 0 6.13 -2.06 7.66 -5.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 12c-1.53 -3.45 -4.4 -5.51 -7.66 -5.51-2.87 0 -5.17 1.53 -6.7 3.69L3.5 8.17v7.66L6.13 13.82c1.53 2.15 3.83 3.69 6.7 3.69 3.26 0 6.13 -2.06 7.66 -5.51z'/><path d='M10.92 9.37c-0.72 1.68 -0.72 3.59 0 5.27'/><path d='M15.95 11.28v0.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
