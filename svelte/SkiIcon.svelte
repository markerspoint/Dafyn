<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.75V6a2 2 0 0 1 2-2h3.75a1.5 1.5 0 0 1 1.5 1.5v4.75l3.85 1.35a2.5 2.5 0 0 1 1.65 2.35v1.8z'/><path d='M3 19.25h15.5a3 3 0 0 0 3-3'/><path d='M8.75 8h4.5M8.75 11.75h4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 8h4.5M8.75 11.75h4.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.75V6a2 2 0 0 1 2-2h3.75a1.5 1.5 0 0 1 1.5 1.5v4.75l3.85 1.35a2.5 2.5 0 0 1 1.65 2.35v1.8z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.25h15.5a3 3 0 0 0 3-3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 15.75V6a2 2 0 0 1 2-2h3.75a1.5 1.5 0 0 1 1.5 1.5v4.75l3.85 1.35a2.5 2.5 0 0 1 1.65 2.35v1.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.75V6a2 2 0 0 1 2-2h3.75a1.5 1.5 0 0 1 1.5 1.5v4.75l3.85 1.35a2.5 2.5 0 0 1 1.65 2.35v1.8z'/><path d='M3 19.25h15.5a3 3 0 0 0 3-3'/><path d='M8.75 8h4.5M8.75 11.75h4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
