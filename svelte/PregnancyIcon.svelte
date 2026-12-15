<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.85' cy='5.65' r='2.15'/><path d='M8.13 9.09h3.01c1.29 0 2.24 0.86 2.5 1.98 0.17 0.69 0.69 1.12 1.38 1.51 1.55 0.86 2.37 2.15 2.37 3.66 0 1.94 -1.38 3.1 -3.23 3.31l-0.34 0.95H8.21c-0.77 -2.58 -1.59 -4.52 -1.59 -7.4V10.81a1.72 1.72 0 0 1 1.51 -1.72z'/><path d='M9.42 11.67v2.8c0 0.86 0.65 1.51 1.51 1.51h2.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.42 11.67v2.8c0 0.86 0.65 1.51 1.51 1.51h2.15' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.85' cy='5.65' r='2.15'/><path d='M8.13 9.09h3.01c1.29 0 2.24 0.86 2.5 1.98 0.17 0.69 0.69 1.12 1.38 1.51 1.55 0.86 2.37 2.15 2.37 3.66 0 1.94 -1.38 3.1 -3.23 3.31l-0.34 0.95H8.21c-0.77 -2.58 -1.59 -4.52 -1.59 -7.4V10.81a1.72 1.72 0 0 1 1.51 -1.72z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.85' cy='5.65' r='2.15'/><path d='M8.13 9.09h3.01c1.29 0 2.24 0.86 2.5 1.98 0.17 0.69 0.69 1.12 1.38 1.51 1.55 0.86 2.37 2.15 2.37 3.66 0 1.94 -1.38 3.1 -3.23 3.31l-0.34 0.95H8.21c-0.77 -2.58 -1.59 -4.52 -1.59 -7.4V10.81a1.72 1.72 0 0 1 1.51 -1.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.85' cy='5.65' r='2.15'/><path d='M8.13 9.09h3.01c1.29 0 2.24 0.86 2.5 1.98 0.17 0.69 0.69 1.12 1.38 1.51 1.55 0.86 2.37 2.15 2.37 3.66 0 1.94 -1.38 3.1 -3.23 3.31l-0.34 0.95H8.21c-0.77 -2.58 -1.59 -4.52 -1.59 -7.4V10.81a1.72 1.72 0 0 1 1.51 -1.72z'/><path d='M9.42 11.67v2.8c0 0.86 0.65 1.51 1.51 1.51h2.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
