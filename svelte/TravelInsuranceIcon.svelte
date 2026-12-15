<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 3.62a1.92 1.92 0 0 1 1.34 0l5.27 2.01A1.92 1.92 0 0 1 19.18 7.4v4.12c0 4.21 -2.78 7.28 -6.51 8.86a1.92 1.92 0 0 1 -1.34 0C7.6 18.8 4.82 15.73 4.82 11.52V7.4a1.92 1.92 0 0 1 1.24 -1.77z'/><rect x='9.13' y='10.56' width='5.75' height='4.79' rx='1.2'/><path d='M10.8 10.56V9.85a0.72 0.72 0 0 1 0.72 -0.72h0.96a0.72 0.72 0 0 1 0.72 0.72v0.72'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.13' y='10.56' width='5.75' height='4.79' rx='1.2' fill='black' stroke-width='1.2'/><path d='M10.8 10.56V9.85a0.72 0.72 0 0 1 0.72 -0.72h0.96a0.72 0.72 0 0 1 0.72 0.72v0.72' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 3.62a1.92 1.92 0 0 1 1.34 0l5.27 2.01A1.92 1.92 0 0 1 19.18 7.4v4.12c0 4.21 -2.78 7.28 -6.51 8.86a1.92 1.92 0 0 1 -1.34 0C7.6 18.8 4.82 15.73 4.82 11.52V7.4a1.92 1.92 0 0 1 1.24 -1.77z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.33 3.62a1.92 1.92 0 0 1 1.34 0l5.27 2.01A1.92 1.92 0 0 1 19.18 7.4v4.12c0 4.21 -2.78 7.28 -6.51 8.86a1.92 1.92 0 0 1 -1.34 0C7.6 18.8 4.82 15.73 4.82 11.52V7.4a1.92 1.92 0 0 1 1.24 -1.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 3.62a1.92 1.92 0 0 1 1.34 0l5.27 2.01A1.92 1.92 0 0 1 19.18 7.4v4.12c0 4.21 -2.78 7.28 -6.51 8.86a1.92 1.92 0 0 1 -1.34 0C7.6 18.8 4.82 15.73 4.82 11.52V7.4a1.92 1.92 0 0 1 1.24 -1.77z'/><rect x='9.13' y='10.56' width='5.75' height='4.79' rx='1.2'/><path d='M10.8 10.56V9.85a0.72 0.72 0 0 1 0.72 -0.72h0.96a0.72 0.72 0 0 1 0.72 0.72v0.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
