<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.1 3h13.8a1 1 0 0 1 .96 1.28l-1.4 4.6a1.5 1.5 0 0 1-1.44 1.07H7a1.5 1.5 0 0 1-1.44-1.07L4.14 4.28A1 1 0 0 1 5.1 3z'/><path d='M9.25 9.95 8 20.5M14.75 9.95 16 20.5'/><path d='M4.5 20.5h15'/><path d='M7.75 6.5h8.5'/><path d='M11 20.5v-3.5a1 1 0 0 1 2 0v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 6.5h8.5' stroke-width='1.8'/><path d='M11 20.5v-3.5a1 1 0 0 1 2 0v3.5z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.1 3h13.8a1 1 0 0 1 .96 1.28l-1.4 4.6a1.5 1.5 0 0 1-1.44 1.07H7a1.5 1.5 0 0 1-1.44-1.07L4.14 4.28A1 1 0 0 1 5.1 3z'/><path d='M9.25 9.95h5.5l1.25 10.55H8z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 20.5h15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.1 3h13.8a1 1 0 0 1 .96 1.28l-1.4 4.6a1.5 1.5 0 0 1-1.44 1.07H7a1.5 1.5 0 0 1-1.44-1.07L4.14 4.28A1 1 0 0 1 5.1 3z'/><path d='M9.25 9.95h5.5l1.25 10.55H8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.1 3h13.8a1 1 0 0 1 .96 1.28l-1.4 4.6a1.5 1.5 0 0 1-1.44 1.07H7a1.5 1.5 0 0 1-1.44-1.07L4.14 4.28A1 1 0 0 1 5.1 3z'/><path d='M9.25 9.95 8 20.5M14.75 9.95 16 20.5'/><path d='M4.5 20.5h15'/><path d='M7.75 6.5h8.5'/><path d='M11 20.5v-3.5a1 1 0 0 1 2 0v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
