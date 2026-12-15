<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5.25a1.75 1.75 0 0 1 2.4-1.6C9.75 4.9 12.25 7.1 15.5 5.9C17.4 5.2 19.5 4.75 19.6 6.4L9.25 20.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.25 6v11.5M11.25 7.25V13.5M14.25 7.1V9.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.5 5.25a1.75 1.75 0 0 1 2.4-1.6C9.75 4.9 12.25 7.1 15.5 5.9C17.4 5.2 19.5 4.75 19.6 6.4L9.25 20.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 6.25v11.25M11.25 7.5V13.25M14.25 7.25V9.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5.25a1.75 1.75 0 0 1 2.4-1.6C9.75 4.9 12.25 7.1 15.5 5.9C17.4 5.2 19.5 4.75 19.6 6.4L9.25 20.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 5.25a1.75 1.75 0 0 1 2.4-1.6C9.75 4.9 12.25 7.1 15.5 5.9C17.4 5.2 19.5 4.75 19.6 6.4L9.25 20.5H6a1.5 1.5 0 0 1-1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 5.25a1.75 1.75 0 0 1 2.4-1.6C9.75 4.9 12.25 7.1 15.5 5.9C17.4 5.2 19.5 4.75 19.6 6.4L9.25 20.5H6a1.5 1.5 0 0 1-1.5-1.5z'/><path d='M8.25 6v11.5M11.25 7.25V13.5M14.25 7.1V9.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
