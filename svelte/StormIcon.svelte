<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/><path d='M12.75 13.5l-3 4.25h4l-2.5 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 13.5l-3 4.25' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 13.5l-3 4.25h4l-2.5 4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/><path d='M12.75 13.5l-3 4.25h4l-2.5 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
