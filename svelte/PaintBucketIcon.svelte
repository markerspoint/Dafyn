<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8h15l-1.4 10.75a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M5 8a7 5 0 0 1 14 0'/><path d='M8.5 8v4a1.25 1.25 0 0 0 2.5 0v-1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 8v4a1.25 1.25 0 0 0 2.5 0v-1.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8h15l-1.4 10.75a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8a7 5 0 0 1 14 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 8h15l-1.4 10.75a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8h15l-1.4 10.75a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M5 8a7 5 0 0 1 14 0'/><path d='M8.5 8v4a1.25 1.25 0 0 0 2.5 0v-1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
