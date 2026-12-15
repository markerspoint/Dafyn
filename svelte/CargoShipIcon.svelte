<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-2.15 5.2A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-1.85-1.3z'/><rect x='5' y='9' width='6' height='4.5' rx='1'/><rect x='11' y='9' width='6' height='4.5' rx='1'/><rect x='8' y='4.5' width='6' height='4.5' rx='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.5h17' stroke-width='1.5'/><path d='M11 9.5v3.5' stroke-width='1.5'/><path d='M7.5 9h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-2.15 5.2A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-1.85-1.3z'/><rect x='5' y='9' width='6' height='4.5' rx='1'/><rect x='11' y='9' width='6' height='4.5' rx='1'/><rect x='8' y='4.5' width='6' height='4.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 13.5h19l-2.15 5.2A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-1.85-1.3z'/><rect x='5' y='9' width='6' height='4.5' rx='1'/><rect x='11' y='9' width='6' height='4.5' rx='1'/><rect x='8' y='4.5' width='6' height='4.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 13.5h19l-2.15 5.2A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-1.85-1.3z'/><rect x='5' y='9' width='6' height='4.5' rx='1'/><rect x='11' y='9' width='6' height='4.5' rx='1'/><rect x='8' y='4.5' width='6' height='4.5' rx='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
