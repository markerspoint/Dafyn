<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.28 10.63L10.82 4.68Q12 3.75 13.18 4.68L20.72 10.63Q21.5 11.25 20.5 11.25L3.5 11.25Q2.5 11.25 3.28 10.63z'/><path d='M4.5 11.25v7.25a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7.25'/><path d='M5.25 14h3M15.75 14h3M5.25 17.5h3M15.75 17.5h3'/><path d='M10.25 20.5v-5.5h3.5v5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 14h3M15.75 14h3M5.25 17.5h3M15.75 17.5h3'/><path d='M10.25 20.5v-5.5h3.5v5.5z' fill='black'/><path d='M4.75 11.25h14.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.28 10.63L10.82 4.68Q12 3.75 13.18 4.68L20.72 10.63Q21.5 11.25 20.5 11.25L3.5 11.25Q2.5 11.25 3.28 10.63z'/><rect x='4.5' y='10' width='15' height='10.5' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.28 10.63L10.82 4.68Q12 3.75 13.18 4.68L20.72 10.63Q21.5 11.25 20.5 11.25L3.5 11.25Q2.5 11.25 3.28 10.63z'/><rect x='4.5' y='10' width='15' height='10.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.28 10.63L10.82 4.68Q12 3.75 13.18 4.68L20.72 10.63Q21.5 11.25 20.5 11.25L3.5 11.25Q2.5 11.25 3.28 10.63z'/><path d='M4.5 11.25v7.25a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7.25'/><path d='M5.25 14h3M15.75 14h3M5.25 17.5h3M15.75 17.5h3'/><path d='M10.25 20.5v-5.5h3.5v5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
