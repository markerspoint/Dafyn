<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.82 10.78a4.42 4.42 0 0 1 4.42 -4.42h3.53a4.42 4.42 0 0 1 4.42 4.42v7.06a2.65 2.65 0 0 1 -2.65 2.65H8.47a2.65 2.65 0 0 1 -2.65 -2.65z'/><path d='M9.79 6.37V5.71a2.21 2.21 0 0 1 4.42 0V6.37'/><rect x='8.69' y='13.65' width='6.62' height='3.97' rx='1.55'/><path d='M10.23 10.56h3.53'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.69' y='13.65' width='6.62' height='3.97' rx='1.55'/><path d='M10.23 10.56h3.53'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.82 10.78a4.42 4.42 0 0 1 4.42 -4.42h3.53a4.42 4.42 0 0 1 4.42 4.42v7.06a2.65 2.65 0 0 1 -2.65 2.65H8.47a2.65 2.65 0 0 1 -2.65 -2.65z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.79 6.37V5.71a2.21 2.21 0 0 1 4.42 0V6.37'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.82 10.78a4.42 4.42 0 0 1 4.42 -4.42h3.53a4.42 4.42 0 0 1 4.42 4.42v7.06a2.65 2.65 0 0 1 -2.65 2.65H8.47a2.65 2.65 0 0 1 -2.65 -2.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.82 10.78a4.42 4.42 0 0 1 4.42 -4.42h3.53a4.42 4.42 0 0 1 4.42 4.42v7.06a2.65 2.65 0 0 1 -2.65 2.65H8.47a2.65 2.65 0 0 1 -2.65 -2.65z'/><path d='M9.79 6.37V5.71a2.21 2.21 0 0 1 4.42 0V6.37'/><rect x='8.69' y='13.65' width='6.62' height='3.97' rx='1.55'/><path d='M10.23 10.56h3.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
