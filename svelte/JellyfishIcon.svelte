<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5a7.5 7.5 0 0 1 15 0c0 .8-.6 1.25-1.25 1.25H5.75c-.65 0-1.25-.45-1.25-1.25z'/><path d='M8 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M12 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M16 12.75c0 2 1 2.5 1 4s-1 2-1 3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8 9.5a4 4 0 0 1 3-3'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.5 11.5a7.5 7.5 0 0 1 15 0c0 .8-.6 1.25-1.25 1.25H5.75c-.65 0-1.25-.45-1.25-1.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 9.5a4 4 0 0 1 3-3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5a7.5 7.5 0 0 1 15 0c0 .8-.6 1.25-1.25 1.25H5.75c-.65 0-1.25-.45-1.25-1.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M12 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M16 12.75c0 2 1 2.5 1 4s-1 2-1 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 11.5a7.5 7.5 0 0 1 15 0c0 .8-.6 1.25-1.25 1.25H5.75c-.65 0-1.25-.45-1.25-1.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 11.5a7.5 7.5 0 0 1 15 0c0 .8-.6 1.25-1.25 1.25H5.75c-.65 0-1.25-.45-1.25-1.25z'/><path d='M8 9.5a4 4 0 0 1 3-3'/><path d='M8 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M12 12.75c0 2 1 2.5 1 4s-1 2-1 3.5M16 12.75c0 2 1 2.5 1 4s-1 2-1 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
