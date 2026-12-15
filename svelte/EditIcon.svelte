<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 4.5H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h7.5a4 4 0 0 0 4-4V13'/><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z' stroke-width='5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4.5' width='15.5' height='16' rx='4'/><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='4.5' width='15.5' height='16' rx='4'/><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 4.5H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h7.5a4 4 0 0 0 4-4V13'/><path transform='rotate(45 15 9)' d='M13 4.5a2 2 0 0 1 4 0v8l-2 3.5-2-3.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
