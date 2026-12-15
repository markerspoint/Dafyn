<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 7.92a2.69 2.69 0 0 1 5.29 -0.71h3.59a2.69 2.69 0 0 1 5.29 0.71c0.9 0.9 1.42 2.22 1.42 3.54 0 4.25 -3.78 7.32 -8.5 7.32s-8.5 -3.07 -8.5 -7.32c0 -1.32 0.52 -2.64 1.42 -3.54z'/><path d='M8.69 13.82c1.89 1.42 4.72 1.42 6.61 0'/><path d='M7.61 7.92v0.01M16.39 7.92v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 13.82c1.89 1.42 4.72 1.42 6.61 0'/><path d='M7.61 7.92v0.01M16.39 7.92v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 7.92a2.69 2.69 0 0 1 5.29 -0.71h3.59a2.69 2.69 0 0 1 5.29 0.71c0.9 0.9 1.42 2.22 1.42 3.54 0 4.25 -3.78 7.32 -8.5 7.32s-8.5 -3.07 -8.5 -7.32c0 -1.32 0.52 -2.64 1.42 -3.54z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.92 7.92a2.69 2.69 0 0 1 5.29 -0.71h3.59a2.69 2.69 0 0 1 5.29 0.71c0.9 0.9 1.42 2.22 1.42 3.54 0 4.25 -3.78 7.32 -8.5 7.32s-8.5 -3.07 -8.5 -7.32c0 -1.32 0.52 -2.64 1.42 -3.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 7.92a2.69 2.69 0 0 1 5.29 -0.71h3.59a2.69 2.69 0 0 1 5.29 0.71c0.9 0.9 1.42 2.22 1.42 3.54 0 4.25 -3.78 7.32 -8.5 7.32s-8.5 -3.07 -8.5 -7.32c0 -1.32 0.52 -2.64 1.42 -3.54z'/><path d='M8.69 13.82c1.89 1.42 4.72 1.42 6.61 0'/><path d='M7.61 7.92v0.01M16.39 7.92v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
