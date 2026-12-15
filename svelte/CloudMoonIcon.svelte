<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 3.5A5 5 0 1 0 13.96 9.12A4 4 0 0 1 8.78 3.5z'/><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 3.5A5 5 0 1 0 13.96 9.12A4 4 0 0 1 8.78 3.5z'/><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.78 3.5A5 5 0 1 0 13.96 9.12A4 4 0 0 1 8.78 3.5z'/><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 3.5A5 5 0 1 0 13.96 9.12A4 4 0 0 1 8.78 3.5z'/><path d='M8.5 19.5H17.25A3.75 3.75 0 0 0 17.65 12.02A4.75 4.75 0 0 0 8.28 13.51A3 3 0 0 0 8.5 19.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
