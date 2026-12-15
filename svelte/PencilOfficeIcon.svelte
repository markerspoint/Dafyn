<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.91 5.34a2.25 2.25 0 0 1 2.25 -2.25h0.5a2.25 2.25 0 0 1 2.25 2.25V16.59L11.41 21.59l-2.5 -5z' transform='rotate(45 11.41 12.59)'/><path d='M8.91 7.09h5M8.91 16.59h5' transform='rotate(45 11.41 12.59)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.41 9.59v4.5' transform='rotate(45 11.41 12.59)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.91 5.34a2.25 2.25 0 0 1 2.25 -2.25h0.5a2.25 2.25 0 0 1 2.25 2.25V16.59L11.41 21.59l-2.5 -5z' transform='rotate(45 11.41 12.59)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.91 7.09h5M8.91 16.59h5' stroke-width='1.6' transform='rotate(45 11.41 12.59)'/><path d='M11.41 9.59v4.5' stroke-width='1.6' transform='rotate(45 11.41 12.59)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.91 5.34a2.25 2.25 0 0 1 2.25 -2.25h0.5a2.25 2.25 0 0 1 2.25 2.25V16.59L11.41 21.59l-2.5 -5z' transform='rotate(45 11.41 12.59)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.91 5.34a2.25 2.25 0 0 1 2.25 -2.25h0.5a2.25 2.25 0 0 1 2.25 2.25V16.59L11.41 21.59l-2.5 -5z' transform='rotate(45 11.41 12.59)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.91 5.34a2.25 2.25 0 0 1 2.25 -2.25h0.5a2.25 2.25 0 0 1 2.25 2.25V16.59L11.41 21.59l-2.5 -5z' transform='rotate(45 11.41 12.59)'/><path d='M8.91 7.09h5M8.91 16.59h5' transform='rotate(45 11.41 12.59)'/><path d='M11.41 9.59v4.5' transform='rotate(45 11.41 12.59)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
