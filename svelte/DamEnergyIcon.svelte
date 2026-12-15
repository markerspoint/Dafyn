<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h3.5l7 17H10z'/><path d='M14.7 11.35 11.9 15.2 14 15.2 13.3 17.65 16.1 13.8 14 13.8z'/><path d='M3 8.5q1.75-1.5 3.5 0M3 13q1.75-1.5 3.5 0M3 17.5q1.75-1.5 3.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.7 11.35 11.9 15.2 14 15.2 13.3 17.65 16.1 13.8 14 13.8z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h3.5l7 17H10z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8.5q1.75-1.5 3.5 0M3 13q1.75-1.5 3.5 0M3 17.5q1.75-1.5 3.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 3.5h3.5l7 17H10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h3.5l7 17H10z'/><path d='M14.7 11.35 11.9 15.2 14 15.2 13.3 17.65 16.1 13.8 14 13.8z'/><path d='M3 8.5q1.75-1.5 3.5 0M3 13q1.75-1.5 3.5 0M3 17.5q1.75-1.5 3.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
