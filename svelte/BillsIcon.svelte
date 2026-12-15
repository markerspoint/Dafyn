<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.48 9.72A2.73 2.73 0 0 1 7.22 6.99h5.47a2.73 2.73 0 0 1 2.73 2.73v10.03l-2.73 -1.37-2.73 1.37-2.73 -1.37-2.73 1.37z'/><path d='M9.5 4.25h7.29a2.73 2.73 0 0 1 2.73 2.73V17.47'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.67 11.09h4.56M7.67 14.28h2.73'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.48 9.72A2.73 2.73 0 0 1 7.22 6.99h5.47a2.73 2.73 0 0 1 2.73 2.73v10.03l-2.73 -1.37-2.73 1.37-2.73 -1.37-2.73 1.37z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.67 11.09h4.56M7.67 14.28h2.73'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.48 9.72A2.73 2.73 0 0 1 7.22 6.99h5.47a2.73 2.73 0 0 1 2.73 2.73v10.03l-2.73 -1.37-2.73 1.37-2.73 -1.37-2.73 1.37z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 4.25h7.29a2.73 2.73 0 0 1 2.73 2.73V17.47'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.48 9.72A2.73 2.73 0 0 1 7.22 6.99h5.47a2.73 2.73 0 0 1 2.73 2.73v10.03l-2.73 -1.37-2.73 1.37-2.73 -1.37-2.73 1.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.48 9.72A2.73 2.73 0 0 1 7.22 6.99h5.47a2.73 2.73 0 0 1 2.73 2.73v10.03l-2.73 -1.37-2.73 1.37-2.73 -1.37-2.73 1.37z'/><path d='M7.67 11.09h4.56M7.67 14.28h2.73'/><path d='M9.5 4.25h7.29a2.73 2.73 0 0 1 2.73 2.73V17.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
