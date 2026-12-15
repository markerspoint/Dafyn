<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.75L4 11.75Q4 10.75 4.5 9.88L6.25 6.87Q6.75 6 7.65 5.57L10.87 4.04Q12 3.5 13.13 4.04L16.35 5.57Q17.25 6 17.75 6.87L19.5 9.88Q20 10.75 20 11.75L20 18.75Q20 20.5 18.25 20.5L5.75 20.5Q4 20.5 4 18.75z'/><path d='M9 20.5v-6.5h6v6.5'/><path d='M9 14l6 6.5M15 14l-6 6.5'/><path d='M10.5 9.5h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 20.5v-6.5h6v6.5'/><path d='M9 14l6 6.5M15 14l-6 6.5' stroke-width='1.5'/><path d='M10.5 9.5h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.75L4 11.75Q4 10.75 4.5 9.88L6.25 6.87Q6.75 6 7.65 5.57L10.87 4.04Q12 3.5 13.13 4.04L16.35 5.57Q17.25 6 17.75 6.87L19.5 9.88Q20 10.75 20 11.75L20 18.75Q20 20.5 18.25 20.5L5.75 20.5Q4 20.5 4 18.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 18.75L4 11.75Q4 10.75 4.5 9.88L6.25 6.87Q6.75 6 7.65 5.57L10.87 4.04Q12 3.5 13.13 4.04L16.35 5.57Q17.25 6 17.75 6.87L19.5 9.88Q20 10.75 20 11.75L20 18.75Q20 20.5 18.25 20.5L5.75 20.5Q4 20.5 4 18.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.75L4 11.75Q4 10.75 4.5 9.88L6.25 6.87Q6.75 6 7.65 5.57L10.87 4.04Q12 3.5 13.13 4.04L16.35 5.57Q17.25 6 17.75 6.87L19.5 9.88Q20 10.75 20 11.75L20 18.75Q20 20.5 18.25 20.5L5.75 20.5Q4 20.5 4 18.75z'/><path d='M9 20.5v-6.5h6v6.5'/><path d='M9 14l6 6.5M15 14l-6 6.5'/><path d='M10.5 9.5h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
