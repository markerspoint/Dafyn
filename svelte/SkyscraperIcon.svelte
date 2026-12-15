<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 20.49L6.5 9.37Q6.5 8 7.87 8L8.45 8Q9.25 8 9.25 7.2L9.25 6.49Q9.25 5 10.74 5L13.26 5Q14.75 5 14.75 6.49L14.75 7.2Q14.75 8 15.55 8L16.13 8Q17.5 8 17.5 9.37L17.5 20.49Q17.5 20.5 17.49 20.5L6.51 20.5Q6.5 20.5 6.5 20.49z'/><path d='M10 11.5v5.5M14 11.5v5.5'/><path d='M12 5V2.5M3.5 20.5h17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11.5v5.5M14 11.5v5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 20.49L6.5 9.37Q6.5 8 7.87 8L8.45 8Q9.25 8 9.25 7.2L9.25 6.49Q9.25 5 10.74 5L13.26 5Q14.75 5 14.75 6.49L14.75 7.2Q14.75 8 15.55 8L16.13 8Q17.5 8 17.5 9.37L17.5 20.49Q17.5 20.5 17.49 20.5L6.51 20.5Q6.5 20.5 6.5 20.49z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5V2.5M3.5 20.5h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 20.49L6.5 9.37Q6.5 8 7.87 8L8.45 8Q9.25 8 9.25 7.2L9.25 6.49Q9.25 5 10.74 5L13.26 5Q14.75 5 14.75 6.49L14.75 7.2Q14.75 8 15.55 8L16.13 8Q17.5 8 17.5 9.37L17.5 20.49Q17.5 20.5 17.49 20.5L6.51 20.5Q6.5 20.5 6.5 20.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 20.49L6.5 9.37Q6.5 8 7.87 8L8.45 8Q9.25 8 9.25 7.2L9.25 6.49Q9.25 5 10.74 5L13.26 5Q14.75 5 14.75 6.49L14.75 7.2Q14.75 8 15.55 8L16.13 8Q17.5 8 17.5 9.37L17.5 20.49Q17.5 20.5 17.49 20.5L6.51 20.5Q6.5 20.5 6.5 20.49z'/><path d='M10 11.5v5.5M14 11.5v5.5'/><path d='M12 5V2.5M3.5 20.5h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
