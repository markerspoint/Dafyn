<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 4.5 19.4 6.4a1.25 1.25 0 0 1 1.1 1.25v2.7a1.25 1.25 0 0 1-1.1 1.25L6.5 13.5z'/><path d='M4.25 3.5v17M2.75 20.5h3'/><path d='M10.5 5.25v7.5M14.75 5.9v6.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 4v10M14.75 4v10' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 4.5 19.4 6.4a1.25 1.25 0 0 1 1.1 1.25v2.7a1.25 1.25 0 0 1-1.1 1.25L6.5 13.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 3.5v17M2.75 20.5h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 4.5 19.4 6.4a1.25 1.25 0 0 1 1.1 1.25v2.7a1.25 1.25 0 0 1-1.1 1.25L6.5 13.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 4.5 19.4 6.4a1.25 1.25 0 0 1 1.1 1.25v2.7a1.25 1.25 0 0 1-1.1 1.25L6.5 13.5z'/><path d='M4.25 3.5v17M2.75 20.5h3'/><path d='M10.5 5.25v7.5M14.75 5.9v6.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
