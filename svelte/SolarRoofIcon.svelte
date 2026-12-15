<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5 11 4.4a1.5 1.5 0 0 1 2 0l8 7.1z'/><path d='M5.5 11.5v7a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-7'/><path d='M8.75 9h6.5M12 6v5.5'/><path d='M10.5 20.5v-2.5a1.5 1.5 0 0 1 3 0v2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 9h6.5M12 6v5.5' stroke-width='1.5'/><path d='M5.5 11.5h13' stroke-width='1.5'/><path d='M10.5 20.5v-2.5a1.5 1.5 0 0 1 3 0v2.5z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5 11 4.4a1.5 1.5 0 0 1 2 0l8 7.1z'/><path d='M5.5 11.5h13v7a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 11.5 11 4.4a1.5 1.5 0 0 1 2 0l8 7.1z'/><path d='M5.5 11.5h13v7a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5 11 4.4a1.5 1.5 0 0 1 2 0l8 7.1z'/><path d='M5.5 11.5v7a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-7'/><path d='M8.75 9h6.5M12 6v5.5'/><path d='M10.5 20.5v-2.5a1.5 1.5 0 0 1 3 0v2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
