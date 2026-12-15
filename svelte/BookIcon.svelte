<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 18.25V6a3.25 3.25 0 0 1 3.25-3.25h10a1 1 0 0 1 1 1v16.5a1 1 0 0 1-1 1H8a3 3 0 0 1-3-3z'/><path d='M19 17.25H8a2 2 0 0 0-2 2'/><path d='M9.5 7.5h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 17.25H8a2 2 0 0 0-2 2' stroke-width='1.75'/><path d='M9.5 7.5h5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 18.25V6a3.25 3.25 0 0 1 3.25-3.25h10a1 1 0 0 1 1 1v16.5a1 1 0 0 1-1 1H8a3 3 0 0 1-3-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 18.25V6a3.25 3.25 0 0 1 3.25-3.25h10a1 1 0 0 1 1 1v16.5a1 1 0 0 1-1 1H8a3 3 0 0 1-3-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 18.25V6a3.25 3.25 0 0 1 3.25-3.25h10a1 1 0 0 1 1 1v16.5a1 1 0 0 1-1 1H8a3 3 0 0 1-3-3z'/><path d='M19 17.25H8a2 2 0 0 0-2 2'/><path d='M9.5 7.5h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
