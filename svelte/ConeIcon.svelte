<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 4.25a1 1 0 0 1 .95-.75h1.6a1 1 0 0 1 .95.75L18 17.5H6z'/><rect x='3' y='17.5' width='18' height='3' rx='1.5'/><path d='M8.2 10.5h7.6M7 14h10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 10.5h14M5 14h14' stroke-width='1.75'/><path d='M5 17.5h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 4.25a1 1 0 0 1 .95-.75h1.6a1 1 0 0 1 .95.75L18 17.5H6z'/><rect x='3' y='17.5' width='18' height='3' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.25 4.25a1 1 0 0 1 .95-.75h1.6a1 1 0 0 1 .95.75L18 17.5H6z'/><rect x='3' y='17.5' width='18' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 4.25a1 1 0 0 1 .95-.75h1.6a1 1 0 0 1 .95.75L18 17.5H6z'/><rect x='3' y='17.5' width='18' height='3' rx='1.5'/><path d='M8.2 10.5h7.6M7 14h10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
