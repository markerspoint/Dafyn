<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.96v-7.66A5.27 5.27 0 0 1 8.77 6.03h0.24a2.15 2.15 0 0 1 3.93 0.72l0.38 0.72h5.03A2.15 2.15 0 0 1 20.5 9.63v2.39a2.15 2.15 0 0 1 -2.15 2.15H13.56v0.72a4.79 4.79 0 0 1 -4.79 4.07z'/><path d='M13.08 11.06h0.96l0.72 0.96 0.72 -0.96h0.96l0.72 0.96 0.72 -0.96h0.48'/><path d='M10.92 8.19v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.08 11.06h0.96l0.72 0.96 0.72 -0.96h0.96l0.72 0.96 0.72 -0.96h0.48'/><path d='M10.92 8.19v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.96v-7.66A5.27 5.27 0 0 1 8.77 6.03h0.24a2.15 2.15 0 0 1 3.93 0.72l0.38 0.72h5.03A2.15 2.15 0 0 1 20.5 9.63v2.39a2.15 2.15 0 0 1 -2.15 2.15H13.56v0.72a4.79 4.79 0 0 1 -4.79 4.07z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.96v-7.66A5.27 5.27 0 0 1 8.77 6.03h0.24a2.15 2.15 0 0 1 3.93 0.72l0.38 0.72h5.03A2.15 2.15 0 0 1 20.5 9.63v2.39a2.15 2.15 0 0 1 -2.15 2.15H13.56v0.72a4.79 4.79 0 0 1 -4.79 4.07z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.96v-7.66A5.27 5.27 0 0 1 8.77 6.03h0.24a2.15 2.15 0 0 1 3.93 0.72l0.38 0.72h5.03A2.15 2.15 0 0 1 20.5 9.63v2.39a2.15 2.15 0 0 1 -2.15 2.15H13.56v0.72a4.79 4.79 0 0 1 -4.79 4.07z'/><path d='M13.08 11.06h0.96l0.72 0.96 0.72 -0.96h0.96l0.72 0.96 0.72 -0.96h0.48'/><path d='M10.92 8.19v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
