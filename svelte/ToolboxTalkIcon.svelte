<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5.5l-4 3.25V17.75H7a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z'/><path d='M8.75 13.25v-1a3.25 3.25 0 0 1 6.5 0v1'/><path d='M7.5 13.5h9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 13.25v-1a3.25 3.25 0 0 1 6.5 0v1z' fill='black' stroke-width='1.6'/><path d='M7.5 13.5h9' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5.5l-4 3.25V17.75H7a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 3.75h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5.5l-4 3.25V17.75H7a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5.5l-4 3.25V17.75H7a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z'/><path d='M8.75 13.25v-1a3.25 3.25 0 0 1 6.5 0v1'/><path d='M7.5 13.5h9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
