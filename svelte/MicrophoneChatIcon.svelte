<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.87A4.37 4.37 0 0 1 8.11 3.5H15.89A4.37 4.37 0 0 1 20.26 7.87V13.21A4.37 4.37 0 0 1 15.89 17.58H9.81L5.93 20.5V17A4.37 4.37 0 0 1 3.74 13.21z'/><rect x='9.81' y='6.65' width='4.37' height='6.07' rx='2.19'/><path d='M7.87 11.03a4.13 4.13 0 0 0 8.26 0M12 15.15v1.46'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.3' y='6.9' width='3.4' height='5.59' rx='1.7' fill='black'/><path d='M7.87 11.03a4.13 4.13 0 0 0 8.26 0M12 15.15v1.46'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.87A4.37 4.37 0 0 1 8.11 3.5H15.89A4.37 4.37 0 0 1 20.26 7.87V13.21A4.37 4.37 0 0 1 15.89 17.58H9.81L5.93 20.5V17A4.37 4.37 0 0 1 3.74 13.21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.74 7.87A4.37 4.37 0 0 1 8.11 3.5H15.89A4.37 4.37 0 0 1 20.26 7.87V13.21A4.37 4.37 0 0 1 15.89 17.58H9.81L5.93 20.5V17A4.37 4.37 0 0 1 3.74 13.21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 7.87A4.37 4.37 0 0 1 8.11 3.5H15.89A4.37 4.37 0 0 1 20.26 7.87V13.21A4.37 4.37 0 0 1 15.89 17.58H9.81L5.93 20.5V17A4.37 4.37 0 0 1 3.74 13.21z'/><rect x='9.81' y='6.65' width='4.37' height='6.07' rx='2.19'/><path d='M7.87 11.03a4.13 4.13 0 0 0 8.26 0M12 15.15v1.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
