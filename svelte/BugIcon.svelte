<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='7.25' width='10' height='12.5' rx='5'/><path d='M9 7.25a3 3 0 0 1 6 0'/><path d='M7 11.5H3.5M7 15.75l-3 1.5M17 11.5h3.5M17 15.75l3 1.5M7.5 8.25 5 5.75M16.5 8.25 19 5.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.25v5.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7' y='7.25' width='10' height='12.5' rx='5'/><path d='M9 7.25a3 3 0 0 1 6 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.25v5.5'/><path d='M8 7.25h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='7.25' width='10' height='12.5' rx='5'/><path d='M9 7.25a3 3 0 0 1 6 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 11.5H3.5M7 15.75l-3 1.5M17 11.5h3.5M17 15.75l3 1.5M7.5 8.25 5 5.75M16.5 8.25 19 5.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7' y='7.25' width='10' height='12.5' rx='5'/><path d='M9 7.25a3 3 0 0 1 6 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='7.25' width='10' height='12.5' rx='5'/><path d='M9 7.25a3 3 0 0 1 6 0'/><path d='M7 11.5H3.5M7 15.75l-3 1.5M17 11.5h3.5M17 15.75l3 1.5M7.5 8.25 5 5.75M16.5 8.25 19 5.75'/><path d='M12 11.25v5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
