<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 12.5Q3.5 11.5 4.32 10.93L8.01 8.34Q8.5 8 8.5 8.6L8.5 10.9Q8.5 11.5 8.99 11.16L13.01 8.34Q13.5 8 13.5 8.6L13.5 10.9Q13.5 11.5 13.99 11.15L15.76 9.85Q16.25 9.5 16.25 8.9L16.25 4.75Q16.25 3.5 17.5 3.5L19 3.5Q20.25 3.5 20.25 4.75L20.25 18Q20.25 20.5 17.75 20.5L6 20.5Q3.5 20.5 3.5 18z'/><path d='M7 15.75h1.5M11.25 15.75h1.5M15.5 15.75h1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 15.75h1.5M11.25 15.75h1.5M15.5 15.75h1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 12.5Q3.5 11.5 4.32 10.93L8.01 8.34Q8.5 8 8.5 8.6L8.5 10.9Q8.5 11.5 8.99 11.16L13.01 8.34Q13.5 8 13.5 8.6L13.5 10.9Q13.5 11.5 13.99 11.15L15.76 9.85Q16.25 9.5 16.25 8.9L16.25 4.75Q16.25 3.5 17.5 3.5L19 3.5Q20.25 3.5 20.25 4.75L20.25 18Q20.25 20.5 17.75 20.5L6 20.5Q3.5 20.5 3.5 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18L3.5 12.5Q3.5 11.5 4.32 10.93L8.01 8.34Q8.5 8 8.5 8.6L8.5 10.9Q8.5 11.5 8.99 11.16L13.01 8.34Q13.5 8 13.5 8.6L13.5 10.9Q13.5 11.5 13.99 11.15L15.76 9.85Q16.25 9.5 16.25 8.9L16.25 4.75Q16.25 3.5 17.5 3.5L19 3.5Q20.25 3.5 20.25 4.75L20.25 18Q20.25 20.5 17.75 20.5L6 20.5Q3.5 20.5 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 12.5Q3.5 11.5 4.32 10.93L8.01 8.34Q8.5 8 8.5 8.6L8.5 10.9Q8.5 11.5 8.99 11.16L13.01 8.34Q13.5 8 13.5 8.6L13.5 10.9Q13.5 11.5 13.99 11.15L15.76 9.85Q16.25 9.5 16.25 8.9L16.25 4.75Q16.25 3.5 17.5 3.5L19 3.5Q20.25 3.5 20.25 4.75L20.25 18Q20.25 20.5 17.75 20.5L6 20.5Q3.5 20.5 3.5 18z'/><path d='M7 15.75h1.5M11.25 15.75h1.5M15.5 15.75h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
