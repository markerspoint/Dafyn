<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.25h14a3 3 0 0 1 3 3v2h-17z'/><rect x='6' y='8.75' width='5' height='3.5' rx='1.5'/><path d='M3.5 4v16M3.5 17.25h17v2.75'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 12.25h14a3 3 0 0 1 3 3v2h-17z'/><rect x='6' y='8.75' width='5' height='3.5' rx='1.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 12.25h4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.25h14a3 3 0 0 1 3 3v2h-17z'/><rect x='6' y='8.75' width='5' height='3.5' rx='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4v16M3.5 17.25h17v2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.25h14a3 3 0 0 1 3 3v2h-17z'/><rect x='6' y='8.75' width='5' height='3.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.25h14a3 3 0 0 1 3 3v2h-17z'/><rect x='6' y='8.75' width='5' height='3.5' rx='1.5'/><path d='M3.5 4v16M3.5 17.25h17v2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
