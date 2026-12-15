<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/><path d='M3.75 3.75 20.25 20.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75 20.25 20.25' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/><path d='M3.75 3.75 20.25 20.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/><path d='M3.75 3.75 20.25 20.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
