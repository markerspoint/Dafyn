<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 5.6 5.1 5.9a2.5 2.5 0 0 0-1.77 3.06l2.33 8.7a2.5 2.5 0 0 0 .59 1.06'/><rect x='8.5' y='3' width='12' height='17.5' rx='3'/><path d='M14.5 15.5c-1.7-1.25-2.9-2.4-2.9-3.7a1.5 1.5 0 0 1 2.9-.65 1.5 1.5 0 0 1 2.9.65c0 1.3-1.2 2.45-2.9 3.7z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 15.5c-1.7-1.25-2.9-2.4-2.9-3.7a1.5 1.5 0 0 1 2.9-.65 1.5 1.5 0 0 1 2.9.65c0 1.3-1.2 2.45-2.9 3.7z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 5.6 5.1 5.9a2.5 2.5 0 0 0-1.77 3.06l2.33 8.7a2.5 2.5 0 0 0 .59 1.06L6.25 5.6z'/><rect x='8.5' y='3' width='12' height='17.5' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 5.6 5.1 5.9a2.5 2.5 0 0 0-1.77 3.06l2.33 8.7a2.5 2.5 0 0 0 .59 1.06L6.25 5.6z'/><rect x='8.5' y='3' width='12' height='17.5' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 5.6 5.1 5.9a2.5 2.5 0 0 0-1.77 3.06l2.33 8.7a2.5 2.5 0 0 0 .59 1.06'/><rect x='8.5' y='3' width='12' height='17.5' rx='3'/><path d='M14.5 15.5c-1.7-1.25-2.9-2.4-2.9-3.7a1.5 1.5 0 0 1 2.9-.65 1.5 1.5 0 0 1 2.9.65c0 1.3-1.2 2.45-2.9 3.7z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
