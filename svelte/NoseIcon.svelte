<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 2.75h6a4 4 0 0 1 4 4v10.5a4 4 0 0 1-4 4h-5.25v-3h-1.5a1 1 0 0 1-1-1v-1.5H6.5a1.25 1.25 0 0 1-1.05-1.9L9.25 8.5C10 7 10.5 5 10.5 2.75z'/><path d='M8.5 12.75a1.5 1.5 0 0 1 2-1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 12.75a1.5 1.5 0 0 1 2-1.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 2.75h6a4 4 0 0 1 4 4v10.5a4 4 0 0 1-4 4h-5.25v-3h-1.5a1 1 0 0 1-1-1v-1.5H6.5a1.25 1.25 0 0 1-1.05-1.9L9.25 8.5C10 7 10.5 5 10.5 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.5 2.75h6a4 4 0 0 1 4 4v10.5a4 4 0 0 1-4 4h-5.25v-3h-1.5a1 1 0 0 1-1-1v-1.5H6.5a1.25 1.25 0 0 1-1.05-1.9L9.25 8.5C10 7 10.5 5 10.5 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 2.75h6a4 4 0 0 1 4 4v10.5a4 4 0 0 1-4 4h-5.25v-3h-1.5a1 1 0 0 1-1-1v-1.5H6.5a1.25 1.25 0 0 1-1.05-1.9L9.25 8.5C10 7 10.5 5 10.5 2.75z'/><path d='M8.5 12.75a1.5 1.5 0 0 1 2-1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
