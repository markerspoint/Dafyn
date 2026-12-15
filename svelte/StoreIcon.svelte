<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25 4.5 5a2.25 2.25 0 0 1 2.12-1.5h10.76A2.25 2.25 0 0 1 19.5 5l1.5 4.25a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0z'/><path d='M4.75 11.5v6.5A2.5 2.5 0 0 0 7.25 20.5h9.5a2.5 2.5 0 0 0 2.5-2.5v-6.5'/><path d='M10 20.5v-3.5a2 2 0 0 1 4 0v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.5v-3.5a2 2 0 0 1 4 0v3.5z' fill='black'/><path d='M4.75 12.4h14.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25 4.5 5a2.25 2.25 0 0 1 2.12-1.5h10.76A2.25 2.25 0 0 1 19.5 5l1.5 4.25a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0z'/><rect x='4.75' y='9' width='14.5' height='11.5' rx='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 9.25 4.5 5a2.25 2.25 0 0 1 2.12-1.5h10.76A2.25 2.25 0 0 1 19.5 5l1.5 4.25a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0z'/><rect x='4.75' y='9' width='14.5' height='11.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25 4.5 5a2.25 2.25 0 0 1 2.12-1.5h10.76A2.25 2.25 0 0 1 19.5 5l1.5 4.25a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0z'/><path d='M4.75 11.5v6.5A2.5 2.5 0 0 0 7.25 20.5h9.5a2.5 2.5 0 0 0 2.5-2.5v-6.5'/><path d='M10 20.5v-3.5a2 2 0 0 1 4 0v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
