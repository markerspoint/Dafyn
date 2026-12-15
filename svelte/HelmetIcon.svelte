<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.84V12a6.89 6.89 0 0 1 13.78 0v0.23h1.61a1.61 1.61 0 0 1 0 3.22H5.11A1.61 1.61 0 0 1 3.5 13.84z'/><path d='M6.26 15.44v1.38a2.07 2.07 0 0 0 2.07 2.07H11.31'/><path d='M10.39 5.11v3.68'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 13.84V12a6.89 6.89 0 0 1 13.78 0v0.23h1.61a1.61 1.61 0 0 1 0 3.22H5.11A1.61 1.61 0 0 1 3.5 13.84z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 5.11v3.68' stroke-width='1.8'/><path d='M4.42 12.23h12.86' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.84V12a6.89 6.89 0 0 1 13.78 0v0.23h1.61a1.61 1.61 0 0 1 0 3.22H5.11A1.61 1.61 0 0 1 3.5 13.84z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 15.44v1.38a2.07 2.07 0 0 0 2.07 2.07H11.31'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.84V12a6.89 6.89 0 0 1 13.78 0v0.23h1.61a1.61 1.61 0 0 1 0 3.22H5.11A1.61 1.61 0 0 1 3.5 13.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.84V12a6.89 6.89 0 0 1 13.78 0v0.23h1.61a1.61 1.61 0 0 1 0 3.22H5.11A1.61 1.61 0 0 1 3.5 13.84z'/><path d='M6.26 15.44v1.38a2.07 2.07 0 0 0 2.07 2.07H11.31'/><path d='M10.39 5.11v3.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
