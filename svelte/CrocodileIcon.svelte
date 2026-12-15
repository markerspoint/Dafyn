<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.5v-8A5.5 5.5 0 0 1 9 6h.25a2.25 2.25 0 0 1 4.1.75l.4.75h5.25A2.25 2.25 0 0 1 21.25 9.75v2.5a2.25 2.25 0 0 1-2.25 2.25H14v.75a5 5 0 0 1-5 4.25z'/><path d='M13.5 11.25h1l.75 1 .75-1h1l.75 1 .75-1h.5'/><path d='M11.25 8.25v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 11.25h1l.75 1 .75-1h1l.75 1 .75-1h.5'/><path d='M11.25 8.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.5v-8A5.5 5.5 0 0 1 9 6h.25a2.25 2.25 0 0 1 4.1.75l.4.75h5.25A2.25 2.25 0 0 1 21.25 9.75v2.5a2.25 2.25 0 0 1-2.25 2.25H14v.75a5 5 0 0 1-5 4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 19.5v-8A5.5 5.5 0 0 1 9 6h.25a2.25 2.25 0 0 1 4.1.75l.4.75h5.25A2.25 2.25 0 0 1 21.25 9.75v2.5a2.25 2.25 0 0 1-2.25 2.25H14v.75a5 5 0 0 1-5 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.5v-8A5.5 5.5 0 0 1 9 6h.25a2.25 2.25 0 0 1 4.1.75l.4.75h5.25A2.25 2.25 0 0 1 21.25 9.75v2.5a2.25 2.25 0 0 1-2.25 2.25H14v.75a5 5 0 0 1-5 4.25z'/><path d='M13.5 11.25h1l.75 1 .75-1h1l.75 1 .75-1h.5'/><path d='M11.25 8.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
