<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 21v-9.5l-3.25 1.75a2 2 0 0 1-1.25.25L6 13a2 2 0 0 1-1.75-2.25l.25-1.25A2.5 2.5 0 0 1 6 7.75l5-2.25a3 3 0 0 1 3.5.75l3 3.5c.35.45.5 1 .5 1.5V21z'/><path d='M15.75 14v.5M15.25 18v.5M8 11.25v.01'/><path d='M10 8.75v0.01'/><path d='M11.5 5.25 11 3M14 5.5l.5-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.75 14v.5M15.25 18v.5M8 11.25v.01'/><path d='M10 8.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 21v-9.5l-3.25 1.75a2 2 0 0 1-1.25.25L6 13a2 2 0 0 1-1.75-2.25l.25-1.25A2.5 2.5 0 0 1 6 7.75l5-2.25a3 3 0 0 1 3.5.75l3 3.5c.35.45.5 1 .5 1.5V21z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 5.25 11 3M14 5.5l.5-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14 21v-9.5l-3.25 1.75a2 2 0 0 1-1.25.25L6 13a2 2 0 0 1-1.75-2.25l.25-1.25A2.5 2.5 0 0 1 6 7.75l5-2.25a3 3 0 0 1 3.5.75l3 3.5c.35.45.5 1 .5 1.5V21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 21v-9.5l-3.25 1.75a2 2 0 0 1-1.25.25L6 13a2 2 0 0 1-1.75-2.25l.25-1.25A2.5 2.5 0 0 1 6 7.75l5-2.25a3 3 0 0 1 3.5.75l3 3.5c.35.45.5 1 .5 1.5V21z'/><path d='M15.75 14v.5M15.25 18v.5M8 11.25v.01'/><path d='M10 8.75v0.01'/><path d='M11.5 5.25 11 3M14 5.5l.5-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
