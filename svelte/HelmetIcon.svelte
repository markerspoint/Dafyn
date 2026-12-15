<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15V13a7.5 7.5 0 0 1 15 0v.25h1.75a1.75 1.75 0 0 1 0 3.5H5.25A1.75 1.75 0 0 1 3.5 15z'/><path d='M6.5 16.75v1.5a2.25 2.25 0 0 0 2.25 2.25H12'/><path d='M11 5.5v4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 5.5v4' stroke-width='1.8'/><path d='M4.5 13.25h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15V13a7.5 7.5 0 0 1 15 0v.25h1.75a1.75 1.75 0 0 1 0 3.5H5.25A1.75 1.75 0 0 1 3.5 15z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.75v1.5a2.25 2.25 0 0 0 2.25 2.25H12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15V13a7.5 7.5 0 0 1 15 0v.25h1.75a1.75 1.75 0 0 1 0 3.5H5.25A1.75 1.75 0 0 1 3.5 15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15V13a7.5 7.5 0 0 1 15 0v.25h1.75a1.75 1.75 0 0 1 0 3.5H5.25A1.75 1.75 0 0 1 3.5 15z'/><path d='M6.5 16.75v1.5a2.25 2.25 0 0 0 2.25 2.25H12'/><path d='M11 5.5v4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
