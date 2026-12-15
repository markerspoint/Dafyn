<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A3.5 3.5 0 0 1 7 4h7a3.5 3.5 0 0 1 3.5 3.5V9h1.5a1.5 1.5 0 0 1 1.5 1.5v6.75A2.75 2.75 0 0 1 17.75 20H7a3.5 3.5 0 0 1-3.5-3.5z'/><path d='M17.5 9v8.5'/><rect x='7' y='7.5' width='7' height='3' rx='1'/><path d='M7 14h7M7 16.75h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 9v8.5' stroke-width='1.6'/><rect x='7' y='7.5' width='7' height='3' rx='1' fill='black'/><path d='M7 14h7M7 16.75h4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A3.5 3.5 0 0 1 7 4h7a3.5 3.5 0 0 1 3.5 3.5V9h1.5a1.5 1.5 0 0 1 1.5 1.5v6.75A2.75 2.75 0 0 1 17.75 20H7a3.5 3.5 0 0 1-3.5-3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7.5A3.5 3.5 0 0 1 7 4h7a3.5 3.5 0 0 1 3.5 3.5V9h1.5a1.5 1.5 0 0 1 1.5 1.5v6.75A2.75 2.75 0 0 1 17.75 20H7a3.5 3.5 0 0 1-3.5-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5A3.5 3.5 0 0 1 7 4h7a3.5 3.5 0 0 1 3.5 3.5V9h1.5a1.5 1.5 0 0 1 1.5 1.5v6.75A2.75 2.75 0 0 1 17.75 20H7a3.5 3.5 0 0 1-3.5-3.5z'/><path d='M17.5 9v8.5'/><rect x='7' y='7.5' width='7' height='3' rx='1'/><path d='M7 14h7M7 16.75h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
