<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 20.25H15A4.75 4.75 0 0 0 15 10.75H9A1.25 1.25 0 0 1 9 8.25h8a1.75 1.75 0 0 0 0-3.5H9A4.75 4.75 0 0 0 9 14.25h6a1.25 1.25 0 0 1 0 2.5H4.5a1.75 1.75 0 0 0 0 3.5z'/><path d='M16.5 6.5v0.01'/><path d='M18.75 6.5h2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.5v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 20.25H15A4.75 4.75 0 0 0 15 10.75H9A1.25 1.25 0 0 1 9 8.25h8a1.75 1.75 0 0 0 0-3.5H9A4.75 4.75 0 0 0 9 14.25h6a1.25 1.25 0 0 1 0 2.5H4.5a1.75 1.75 0 0 0 0 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.75 6.5h2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 20.25H15A4.75 4.75 0 0 0 15 10.75H9A1.25 1.25 0 0 1 9 8.25h8a1.75 1.75 0 0 0 0-3.5H9A4.75 4.75 0 0 0 9 14.25h6a1.25 1.25 0 0 1 0 2.5H4.5a1.75 1.75 0 0 0 0 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 20.25H15A4.75 4.75 0 0 0 15 10.75H9A1.25 1.25 0 0 1 9 8.25h8a1.75 1.75 0 0 0 0-3.5H9A4.75 4.75 0 0 0 9 14.25h6a1.25 1.25 0 0 1 0 2.5H4.5a1.75 1.75 0 0 0 0 3.5z'/><path d='M16.5 6.5v0.01'/><path d='M18.75 6.5h2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
