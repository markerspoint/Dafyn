<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25 6 6.75l6-3.25 6 3.25 2.5 4.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/><path d='M9 20.5v-5.5a1.25 1.25 0 0 1 1.25-1.25h3.5A1.25 1.25 0 0 1 15 15v5.5'/><path d='M9.25 14l5.5 6.25M14.75 14l-5.5 6.25'/><rect x='10.5' y='8' width='3' height='2.5' rx='.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 21.5v-6.5a1.25 1.25 0 0 1 1.25-1.25h3.5A1.25 1.25 0 0 1 15 15v6.5z' fill='black'/><rect x='10.5' y='8' width='3' height='2.5' rx='.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25 6 6.75l6-3.25 6 3.25 2.5 4.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 14.75l4.5 5.25M14.25 14.75l-4.5 5.25' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.25 6 6.75l6-3.25 6 3.25 2.5 4.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.25 6 6.75l6-3.25 6 3.25 2.5 4.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/><path d='M9 20.5v-5.5a1.25 1.25 0 0 1 1.25-1.25h3.5A1.25 1.25 0 0 1 15 15v5.5'/><path d='M9.25 14l5.5 6.25M14.75 14l-5.5 6.25'/><rect x='10.5' y='8' width='3' height='2.5' rx='.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
