<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5'/><path d='M8 7.75h3'/><path d='M7.75 14.5h8.5l-1.3 2.6a1 1 0 0 1-.9.55H9.95a1 1 0 0 1-.9-.55z'/><rect x='9.75' y='11.25' width='4.5' height='3.25' rx='0.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5' stroke-width='1.6'/><path d='M8 7.75h3'/><path d='M7.75 14.5h8.5l-1.3 2.6a1 1 0 0 1-.9.55H9.95a1 1 0 0 1-.9-.55z' fill='black' stroke-width='1.6'/><rect x='9.75' y='11.25' width='4.5' height='3.25' rx='0.75' fill='black' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5'/><path d='M8 7.75h3'/><path d='M7.75 14.5h8.5l-1.3 2.6a1 1 0 0 1-.9.55H9.95a1 1 0 0 1-.9-.55z'/><rect x='9.75' y='11.25' width='4.5' height='3.25' rx='0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
