<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 11.25A4.75 4.75 0 0 1 8.75 6.5H12a4 4 0 0 1 4 4v3.75a2 2 0 0 1-2 2H8.75A4.75 4.75 0 0 1 4 11.5z'/><path d='M4.5 3.5h15M12 3.5v3M16 10.75h5M21 9v3.5M6 19.5h11M8.5 16.25v3.25M13.5 16.25v3.25'/><path d='M6 10.5a2 2 0 0 1 2-2h2v3.75H6z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.5a2 2 0 0 1 2-2h2v3.75H6z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 11.25A4.75 4.75 0 0 1 8.75 6.5H12a4 4 0 0 1 4 4v3.75a2 2 0 0 1-2 2H8.75A4.75 4.75 0 0 1 4 11.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3.5h15M12 3.5v3M16 10.75h5M21 9v3.5M6 19.5h11M8.5 16.25v3.25M13.5 16.25v3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 11.25A4.75 4.75 0 0 1 8.75 6.5H12a4 4 0 0 1 4 4v3.75a2 2 0 0 1-2 2H8.75A4.75 4.75 0 0 1 4 11.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 11.25A4.75 4.75 0 0 1 8.75 6.5H12a4 4 0 0 1 4 4v3.75a2 2 0 0 1-2 2H8.75A4.75 4.75 0 0 1 4 11.5z'/><path d='M4.5 3.5h15M12 3.5v3M16 10.75h5M21 9v3.5M6 19.5h11M8.5 16.25v3.25M13.5 16.25v3.25'/><path d='M6 10.5a2 2 0 0 1 2-2h2v3.75H6z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
