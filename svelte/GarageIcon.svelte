<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 18.5L3.25 11.75Q3.25 10.25 4.5 9.43L10.75 5.32Q12 4.5 13.25 5.32L19.5 9.43Q20.75 10.25 20.75 11.75L20.75 18.5Q20.75 20.5 18.75 20.5L5.25 20.5Q3.25 20.5 3.25 18.5z'/><path d='M7 20.5v-7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v7'/><path d='M7.25 15.5h9.5M7.25 18.25h9.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 20.5v-7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v7'/><path d='M7.25 15.5h9.5M7.25 18.25h9.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 18.5L3.25 11.75Q3.25 10.25 4.5 9.43L10.75 5.32Q12 4.5 13.25 5.32L19.5 9.43Q20.75 10.25 20.75 11.75L20.75 18.5Q20.75 20.5 18.75 20.5L5.25 20.5Q3.25 20.5 3.25 18.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 18.5L3.25 11.75Q3.25 10.25 4.5 9.43L10.75 5.32Q12 4.5 13.25 5.32L19.5 9.43Q20.75 10.25 20.75 11.75L20.75 18.5Q20.75 20.5 18.75 20.5L5.25 20.5Q3.25 20.5 3.25 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 18.5L3.25 11.75Q3.25 10.25 4.5 9.43L10.75 5.32Q12 4.5 13.25 5.32L19.5 9.43Q20.75 10.25 20.75 11.75L20.75 18.5Q20.75 20.5 18.75 20.5L5.25 20.5Q3.25 20.5 3.25 18.5z'/><path d='M7 20.5v-7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v7'/><path d='M7.25 15.5h9.5M7.25 18.25h9.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
