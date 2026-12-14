<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.66 8.48Q2.5 7.75 3.24 7.85L9.01 8.59Q10.25 8.75 10.12 9.99L9.78 13.14Q9.5 15.75 6.88 15.75L6.88 15.75Q4.25 15.75 3.69 13.19z'/><path d='M21.34 8.48Q21.5 7.75 20.76 7.85L14.99 8.59Q13.75 8.75 13.88 9.99L14.22 13.14Q14.5 15.75 17.12 15.75L17.12 15.75Q19.75 15.75 20.31 13.19z'/><path d='M10.25 10.25a2 2 0 0 1 3.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 11.25l1.5-1.25M15.75 11.25l1.5-1.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.66 8.48Q2.5 7.75 3.24 7.85L9.01 8.59Q10.25 8.75 10.12 9.99L9.78 13.14Q9.5 15.75 6.88 15.75L6.88 15.75Q4.25 15.75 3.69 13.19z'/><path d='M21.34 8.48Q21.5 7.75 20.76 7.85L14.99 8.59Q13.75 8.75 13.88 9.99L14.22 13.14Q14.5 15.75 17.12 15.75L17.12 15.75Q19.75 15.75 20.31 13.19z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10.25a2 2 0 0 1 3.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M2.66 8.48Q2.5 7.75 3.24 7.85L9.01 8.59Q10.25 8.75 10.12 9.99L9.78 13.14Q9.5 15.75 6.88 15.75L6.88 15.75Q4.25 15.75 3.69 13.19z'/><path d='M21.34 8.48Q21.5 7.75 20.76 7.85L14.99 8.59Q13.75 8.75 13.88 9.99L14.22 13.14Q14.5 15.75 17.12 15.75L17.12 15.75Q19.75 15.75 20.31 13.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.66 8.48Q2.5 7.75 3.24 7.85L9.01 8.59Q10.25 8.75 10.12 9.99L9.78 13.14Q9.5 15.75 6.88 15.75L6.88 15.75Q4.25 15.75 3.69 13.19z'/><path d='M21.34 8.48Q21.5 7.75 20.76 7.85L14.99 8.59Q13.75 8.75 13.88 9.99L14.22 13.14Q14.5 15.75 17.12 15.75L17.12 15.75Q19.75 15.75 20.31 13.19z'/><path d='M10.25 10.25a2 2 0 0 1 3.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
