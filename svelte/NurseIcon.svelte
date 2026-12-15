<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 7.81V5.27c0 -0.57 0.38 -1.05 0.96 -1.2L12 3.5l3.11 0.57c0.57 0.14 0.96 0.62 0.96 1.2v2.54z'/><path d='M8.89 7.81v1.44a3.11 3.11 0 0 0 6.23 0v-1.44'/><path d='M4.82 20.5v-0.72a5.27 5.27 0 0 1 5.27 -5.27h3.83a5.27 5.27 0 0 1 5.27 5.27v0.72z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.6v2.2M10.9 5.7h2.2' stroke-width='1.3'/><path d='M8.17 7.81h7.66' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 7.81V5.27c0 -0.57 0.38 -1.05 0.96 -1.2L12 3.5l3.11 0.57c0.57 0.14 0.96 0.62 0.96 1.2v2.54z'/><path d='M8.89 7.81v1.44a3.11 3.11 0 0 0 6.23 0v-1.44z'/><path d='M4.82 20.5v-0.72a5.27 5.27 0 0 1 5.27 -5.27h3.83a5.27 5.27 0 0 1 5.27 5.27v0.72z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.93 7.81V5.27c0 -0.57 0.38 -1.05 0.96 -1.2L12 3.5l3.11 0.57c0.57 0.14 0.96 0.62 0.96 1.2v2.54z'/><path d='M8.89 7.81v1.44a3.11 3.11 0 0 0 6.23 0v-1.44z'/><path d='M4.82 20.5v-0.72a5.27 5.27 0 0 1 5.27 -5.27h3.83a5.27 5.27 0 0 1 5.27 5.27v0.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 7.81V5.27c0 -0.57 0.38 -1.05 0.96 -1.2L12 3.5l3.11 0.57c0.57 0.14 0.96 0.62 0.96 1.2v2.54z'/><path d='M8.89 7.81v1.44a3.11 3.11 0 0 0 6.23 0v-1.44'/><path d='M4.82 20.5v-0.72a5.27 5.27 0 0 1 5.27 -5.27h3.83a5.27 5.27 0 0 1 5.27 5.27v0.72z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
