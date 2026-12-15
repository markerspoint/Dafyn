<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.8 4.2Q9.59 3.5 10.31 3.5L13.69 3.5Q14.41 3.5 14.2 4.2L13.42 6.67Q13.2 7.36 12.48 7.36L11.52 7.36Q10.8 7.36 10.58 6.67z'/><path d='M10.8 7.36L13.2 7.36L15.17 16.3Q15.37 17.24 14.72 17.94L12.66 20.15Q12 20.86 11.34 20.15L9.28 17.94Q8.63 17.24 8.83 16.3z'/><path d='M10.55 13.14l3.37 -2.41'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.11 7.36h5.78' stroke-width='1.5'/><path d='M10.55 13.14l3.37 -2.41' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.8 4.2Q9.59 3.5 10.31 3.5L13.69 3.5Q14.41 3.5 14.2 4.2L13.42 6.67Q13.2 7.36 12.48 7.36L11.52 7.36Q10.8 7.36 10.58 6.67z'/><path d='M10.8 7.36L13.2 7.36L15.17 16.3Q15.37 17.24 14.72 17.94L12.66 20.15Q12 20.86 11.34 20.15L9.28 17.94Q8.63 17.24 8.83 16.3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.8 4.2Q9.59 3.5 10.31 3.5L13.69 3.5Q14.41 3.5 14.2 4.2L13.42 6.67Q13.2 7.36 12.48 7.36L11.52 7.36Q10.8 7.36 10.58 6.67z'/><path d='M10.8 7.36L13.2 7.36L15.17 16.3Q15.37 17.24 14.72 17.94L12.66 20.15Q12 20.86 11.34 20.15L9.28 17.94Q8.63 17.24 8.83 16.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.8 4.2Q9.59 3.5 10.31 3.5L13.69 3.5Q14.41 3.5 14.2 4.2L13.42 6.67Q13.2 7.36 12.48 7.36L11.52 7.36Q10.8 7.36 10.58 6.67z'/><path d='M10.8 7.36L13.2 7.36L15.17 16.3Q15.37 17.24 14.72 17.94L12.66 20.15Q12 20.86 11.34 20.15L9.28 17.94Q8.63 17.24 8.83 16.3z'/><path d='M10.55 13.14l3.37 -2.41'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
