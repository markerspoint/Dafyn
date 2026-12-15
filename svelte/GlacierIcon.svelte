<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 16.5 4.25 8.75 8.5 5.5 12.75 7.5 17 4.25 21.5 9.25V16.5z'/><path d='M8.5 9.25v3.5M12.75 11v4M17 8.5v3.5'/><path d='M2.5 20.25c1.5-1 3.25-1 4.75 0s3.25 1 4.75 0 3.25-1 4.75 0 3.25 1 4.75 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9.25v3.5M12.75 11v4M17 8.5v3.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 16.5 4.25 8.75 8.5 5.5 12.75 7.5 17 4.25 21.5 9.25V16.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.25c1.5-1 3.25-1 4.75 0s3.25 1 4.75 0 3.25-1 4.75 0 3.25 1 4.75 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 16.5 4.25 8.75 8.5 5.5 12.75 7.5 17 4.25 21.5 9.25V16.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 16.5 4.25 8.75 8.5 5.5 12.75 7.5 17 4.25 21.5 9.25V16.5z'/><path d='M8.5 9.25v3.5M12.75 11v4M17 8.5v3.5'/><path d='M2.5 20.25c1.5-1 3.25-1 4.75 0s3.25 1 4.75 0 3.25-1 4.75 0 3.25 1 4.75 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
