<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 7.37C8.8 5.54 11.09 6.68 13.39 5.77s5.73 -0.92 6.88 2.29c0.92 2.75 -1.15 4.58 0 7.11s-2.29 4.13 -5.96 3.44-5.5 0.69 -8.25 -0.69S3.07 13.56 3.99 10.81 4.68 8.75 6.51 7.37z'/><path d='M7.88 10.58c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0M10.18 14.02c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.88 10.58c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0M10.18 14.02c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 7.37C8.8 5.54 11.09 6.68 13.39 5.77s5.73 -0.92 6.88 2.29c0.92 2.75 -1.15 4.58 0 7.11s-2.29 4.13 -5.96 3.44-5.5 0.69 -8.25 -0.69S3.07 13.56 3.99 10.81 4.68 8.75 6.51 7.37z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.51 7.37C8.8 5.54 11.09 6.68 13.39 5.77s5.73 -0.92 6.88 2.29c0.92 2.75 -1.15 4.58 0 7.11s-2.29 4.13 -5.96 3.44-5.5 0.69 -8.25 -0.69S3.07 13.56 3.99 10.81 4.68 8.75 6.51 7.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 7.37C8.8 5.54 11.09 6.68 13.39 5.77s5.73 -0.92 6.88 2.29c0.92 2.75 -1.15 4.58 0 7.11s-2.29 4.13 -5.96 3.44-5.5 0.69 -8.25 -0.69S3.07 13.56 3.99 10.81 4.68 8.75 6.51 7.37z'/><path d='M7.88 10.58c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0M10.18 14.02c0.92 -0.69 1.83 -0.69 2.75 0s1.83 0.69 2.75 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
