<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6a1 1 0 0 1 .63-.93l4.37-1.75 7 2.15 4.63-1.85a1 1 0 0 1 1.37.93V17.4a1 1 0 0 1-.63.93L15.5 20.08l-7-2.15-4.63 1.85A1 1 0 0 1 3.5 18.85z'/><path d='M8.5 4v14M15.5 6v14'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 4v14M15.5 6v14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6a1 1 0 0 1 .63-.93l4.37-1.75 7 2.15 4.63-1.85a1 1 0 0 1 1.37.93V17.4a1 1 0 0 1-.63.93L15.5 20.08l-7-2.15-4.63 1.85A1 1 0 0 1 3.5 18.85z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.6a1 1 0 0 1 .63-.93l4.37-1.75 7 2.15 4.63-1.85a1 1 0 0 1 1.37.93V17.4a1 1 0 0 1-.63.93L15.5 20.08l-7-2.15-4.63 1.85A1 1 0 0 1 3.5 18.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.6a1 1 0 0 1 .63-.93l4.37-1.75 7 2.15 4.63-1.85a1 1 0 0 1 1.37.93V17.4a1 1 0 0 1-.63.93L15.5 20.08l-7-2.15-4.63 1.85A1 1 0 0 1 3.5 18.85z'/><path d='M8.5 4v14M15.5 6v14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
