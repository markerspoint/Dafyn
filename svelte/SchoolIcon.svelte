<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.25L4 13Q4 11.5 5.19 10.59L9.77 7.11Q10.25 6.75 10.25 6.15L10.25 4Q10.25 3 11.25 3L12.75 3Q13.75 3 13.75 4L13.75 6.15Q13.75 6.75 14.23 7.11L18.81 10.59Q20 11.5 20 13L20 18.25Q20 20.5 17.75 20.5L6.25 20.5Q4 20.5 4 18.25z'/><path d='M10.5 20.5v-3a1.5 1.5 0 0 1 3 0v3'/><path d='M7 14.5h1.5M15.5 14.5h1.5'/><circle cx='12' cy='10.75' r='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5v-3a1.5 1.5 0 0 1 3 0v3z' fill='black'/><path d='M7 14.5h1.5M15.5 14.5h1.5'/><circle cx='12' cy='10.75' r='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.25L4 13Q4 11.5 5.19 10.59L9.77 7.11Q10.25 6.75 10.25 6.15L10.25 4Q10.25 3 11.25 3L12.75 3Q13.75 3 13.75 4L13.75 6.15Q13.75 6.75 14.23 7.11L18.81 10.59Q20 11.5 20 13L20 18.25Q20 20.5 17.75 20.5L6.25 20.5Q4 20.5 4 18.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 18.25L4 13Q4 11.5 5.19 10.59L9.77 7.11Q10.25 6.75 10.25 6.15L10.25 4Q10.25 3 11.25 3L12.75 3Q13.75 3 13.75 4L13.75 6.15Q13.75 6.75 14.23 7.11L18.81 10.59Q20 11.5 20 13L20 18.25Q20 20.5 17.75 20.5L6.25 20.5Q4 20.5 4 18.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.25L4 13Q4 11.5 5.19 10.59L9.77 7.11Q10.25 6.75 10.25 6.15L10.25 4Q10.25 3 11.25 3L12.75 3Q13.75 3 13.75 4L13.75 6.15Q13.75 6.75 14.23 7.11L18.81 10.59Q20 11.5 20 13L20 18.25Q20 20.5 17.75 20.5L6.25 20.5Q4 20.5 4 18.25z'/><path d='M10.5 20.5v-3a1.5 1.5 0 0 1 3 0v3'/><path d='M7 14.5h1.5M15.5 14.5h1.5'/><circle cx='12' cy='10.75' r='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
