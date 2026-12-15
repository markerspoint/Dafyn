<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 18.26A4.03 4.03 0 0 1 7.33 10.21A5.16 5.16 0 0 1 17.59 10.74A3.81 3.81 0 0 1 16.69 18.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.99 16.02V10.86M9.75 13.11l2.24 -2.24 2.24 2.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.73 18.26A4.03 4.03 0 0 1 7.33 10.21A5.16 5.16 0 0 1 17.59 10.74A3.81 3.81 0 0 1 16.69 18.26z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.99 16.02V10.86M9.75 13.11l2.24 -2.24 2.24 2.24'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 18.26A4.03 4.03 0 0 1 7.33 10.21A5.16 5.16 0 0 1 17.59 10.74A3.81 3.81 0 0 1 16.69 18.26z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.73 18.26A4.03 4.03 0 0 1 7.33 10.21A5.16 5.16 0 0 1 17.59 10.74A3.81 3.81 0 0 1 16.69 18.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 18.26A4.03 4.03 0 0 1 7.33 10.21A5.16 5.16 0 0 1 17.59 10.74A3.81 3.81 0 0 1 16.69 18.26z'/><path d='M11.99 16.02V10.86M9.75 13.11l2.24 -2.24 2.24 2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
