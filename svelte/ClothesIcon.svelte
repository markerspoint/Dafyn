<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 2.75v3.5L7.75 8.75a2 2 0 0 0 .5 2.25L4.5 19a1 1 0 0 0 .9 1.5h13.2a1 1 0 0 0 .9-1.5L15.75 11a2 2 0 0 0 .5-2.25L15 6.25v-3.5c-.75 1.5-1.75 2.25-3 2.25S9.75 4.25 9 2.75z'/><path d='M8.5 11h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 11h8' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 2.75v3.5L7.75 8.75a2 2 0 0 0 .5 2.25L4.5 19a1 1 0 0 0 .9 1.5h13.2a1 1 0 0 0 .9-1.5L15.75 11a2 2 0 0 0 .5-2.25L15 6.25v-3.5c-.75 1.5-1.75 2.25-3 2.25S9.75 4.25 9 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 2.75v3.5L7.75 8.75a2 2 0 0 0 .5 2.25L4.5 19a1 1 0 0 0 .9 1.5h13.2a1 1 0 0 0 .9-1.5L15.75 11a2 2 0 0 0 .5-2.25L15 6.25v-3.5c-.75 1.5-1.75 2.25-3 2.25S9.75 4.25 9 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 2.75v3.5L7.75 8.75a2 2 0 0 0 .5 2.25L4.5 19a1 1 0 0 0 .9 1.5h13.2a1 1 0 0 0 .9-1.5L15.75 11a2 2 0 0 0 .5-2.25L15 6.25v-3.5c-.75 1.5-1.75 2.25-3 2.25S9.75 4.25 9 2.75z'/><path d='M8.5 11h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
