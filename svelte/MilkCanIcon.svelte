<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 5.62h3.78v2.36l3.07 3.07c0.47 0.47 0.71 1.04 0.71 1.7v5.86a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89v-5.86c0 -0.66 0.24 -1.23 0.71 -1.7L10.11 7.98z'/><rect x='8.93' y='3.5' width='6.14' height='2.12' rx='1.06'/><path d='M6.33 14.6h11.33'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 5.62h5.67' stroke-width='1.4'/><path d='M6.33 14.6h11.33'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 5.62h3.78v2.36l3.07 3.07c0.47 0.47 0.71 1.04 0.71 1.7v5.86a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89v-5.86c0 -0.66 0.24 -1.23 0.71 -1.7L10.11 7.98z'/><rect x='8.93' y='3.5' width='6.14' height='2.12' rx='1.06'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.11 5.62h3.78v2.36l3.07 3.07c0.47 0.47 0.71 1.04 0.71 1.7v5.86a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89v-5.86c0 -0.66 0.24 -1.23 0.71 -1.7L10.11 7.98z'/><rect x='8.93' y='3.5' width='6.14' height='2.12' rx='1.06'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 5.62h3.78v2.36l3.07 3.07c0.47 0.47 0.71 1.04 0.71 1.7v5.86a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89v-5.86c0 -0.66 0.24 -1.23 0.71 -1.7L10.11 7.98z'/><rect x='8.93' y='3.5' width='6.14' height='2.12' rx='1.06'/><path d='M6.33 14.6h11.33'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
