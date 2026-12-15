<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5L9.5 6.75Q9.5 5.75 10.36 5.24L13.64 3.26Q14.5 2.75 14.5 3.75L14.5 9.5z'/><rect x='8.5' y='9.5' width='7' height='3' rx='0.75'/><rect x='7.5' y='12.5' width='9' height='9' rx='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 12.5h10M8 9.5h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5L9.5 6.75Q9.5 5.75 10.36 5.24L13.64 3.26Q14.5 2.75 14.5 3.75L14.5 9.5z'/><rect x='8.5' y='9.5' width='7' height='3' rx='0.75'/><rect x='7.5' y='12.5' width='9' height='9' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 9.5L9.5 6.75Q9.5 5.75 10.36 5.24L13.64 3.26Q14.5 2.75 14.5 3.75L14.5 9.5z'/><rect x='8.5' y='9.5' width='7' height='3' rx='0.75'/><rect x='7.5' y='12.5' width='9' height='9' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5L9.5 6.75Q9.5 5.75 10.36 5.24L13.64 3.26Q14.5 2.75 14.5 3.75L14.5 9.5z'/><rect x='8.5' y='9.5' width='7' height='3' rx='0.75'/><rect x='7.5' y='12.5' width='9' height='9' rx='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
