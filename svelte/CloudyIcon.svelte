<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.45 13.5H18.75A2.75 2.75 0 0 0 19.75 8.19A3.75 3.75 0 1 0 12.34 9.07'/><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 13.5H18.75A2.75 2.75 0 0 0 19.75 8.19A3.75 3.75 0 1 0 12.26 8.51A2.5 2.5 0 0 0 12.5 13.5z'/><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.5 13.5H18.75A2.75 2.75 0 0 0 19.75 8.19A3.75 3.75 0 1 0 12.26 8.51A2.5 2.5 0 0 0 12.5 13.5z'/><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.45 13.5H18.75A2.75 2.75 0 0 0 19.75 8.19A3.75 3.75 0 1 0 12.34 9.07'/><path d='M5.75 19.5H14A3.5 3.5 0 0 0 14.24 12.51A4.5 4.5 0 1 0 5.26 13.04A3.25 3.25 0 0 0 5.75 19.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
