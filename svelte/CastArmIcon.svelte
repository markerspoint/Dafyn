<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5a2.25 2.25 0 0 1 4.5 0v7.75h7.5v8H8.75a4.25 4.25 0 0 1-4.25-4.25z'/><rect x='16.5' y='13.5' width='4' height='6.5' rx='2'/><path d='M10.25 12.75v8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 12.75v8' stroke-width='1.6'/><path d='M16.5 13v7.25' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5a2.25 2.25 0 0 1 4.5 0v7.75h7.5v8H8.75a4.25 4.25 0 0 1-4.25-4.25z'/><rect x='16.5' y='13.5' width='4' height='6.5' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 5a2.25 2.25 0 0 1 4.5 0v7.75h7.5v8H8.75a4.25 4.25 0 0 1-4.25-4.25z'/><rect x='16.5' y='13.5' width='4' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5a2.25 2.25 0 0 1 4.5 0v7.75h7.5v8H8.75a4.25 4.25 0 0 1-4.25-4.25z'/><rect x='16.5' y='13.5' width='4' height='6.5' rx='2'/><path d='M10.25 12.75v8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
