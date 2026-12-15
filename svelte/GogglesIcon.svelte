<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.5a3.5 3.5 0 0 1-3.5 3.5h-2.4a2 2 0 0 1-1.6-.8l-.7-.9a1 1 0 0 0-1.6 0l-.7.9a2 2 0 0 1-1.6.8H6.5A3.5 3.5 0 0 1 3 14z'/><rect x='5.75' y='10' width='4.75' height='4.5' rx='1.75'/><rect x='13.5' y='10' width='4.75' height='4.5' rx='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='10' width='4.75' height='4.5' rx='1.75' fill='black'/><rect x='13.5' y='10' width='4.75' height='4.5' rx='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.5a3.5 3.5 0 0 1-3.5 3.5h-2.4a2 2 0 0 1-1.6-.8l-.7-.9a1 1 0 0 0-1.6 0l-.7.9a2 2 0 0 1-1.6.8H6.5A3.5 3.5 0 0 1 3 14z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 10.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.5a3.5 3.5 0 0 1-3.5 3.5h-2.4a2 2 0 0 1-1.6-.8l-.7-.9a1 1 0 0 0-1.6 0l-.7.9a2 2 0 0 1-1.6.8H6.5A3.5 3.5 0 0 1 3 14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.5a3.5 3.5 0 0 1-3.5 3.5h-2.4a2 2 0 0 1-1.6-.8l-.7-.9a1 1 0 0 0-1.6 0l-.7.9a2 2 0 0 1-1.6.8H6.5A3.5 3.5 0 0 1 3 14z'/><rect x='5.75' y='10' width='4.75' height='4.5' rx='1.75'/><rect x='13.5' y='10' width='4.75' height='4.5' rx='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
