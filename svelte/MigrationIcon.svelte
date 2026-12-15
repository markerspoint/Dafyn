<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6c0-1.4 2.4-2.5 5.25-2.5s5.25 1.1 5.25 2.5v12c0 1.4-2.4 2.5-5.25 2.5S3.25 19.4 3.25 18z'/><path d='M3.25 6c0 1.4 2.4 2.5 5.25 2.5s5.25-1.1 5.25-2.5'/><path d='M15.5 12h5M18.25 9.25 21 12l-2.75 2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6c0 1.4 2.4 2.5 5.25 2.5s5.25-1.1 5.25-2.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6c0-1.4 2.4-2.5 5.25-2.5s5.25 1.1 5.25 2.5v12c0 1.4-2.4 2.5-5.25 2.5S3.25 19.4 3.25 18z'/><path d='M18.25 9.25 21 12l-2.75 2.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 12h5M18.25 9.25 21 12l-2.75 2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 6c0-1.4 2.4-2.5 5.25-2.5s5.25 1.1 5.25 2.5v12c0 1.4-2.4 2.5-5.25 2.5S3.25 19.4 3.25 18z'/><path d='M18.25 9.25 21 12l-2.75 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6c0-1.4 2.4-2.5 5.25-2.5s5.25 1.1 5.25 2.5v12c0 1.4-2.4 2.5-5.25 2.5S3.25 19.4 3.25 18z'/><path d='M3.25 6c0 1.4 2.4 2.5 5.25 2.5s5.25-1.1 5.25-2.5'/><path d='M15.5 12h5M18.25 9.25 21 12l-2.75 2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
