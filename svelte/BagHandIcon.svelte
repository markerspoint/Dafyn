<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 9.42h11.62a1.29 1.29 0 0 1 1.29 1.16l0.65 6.88a1.72 1.72 0 0 1 -1.72 1.85H5.98a1.72 1.72 0 0 1 -1.72 -1.85l0.65 -6.88A1.29 1.29 0 0 1 6.19 9.42z'/><path d='M8.99 9.42V7.7a3.01 3.01 0 0 1 6.02 0v1.72'/><path d='M4.9 12.65Q12 15.01 19.1 12.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.19 9.42h11.62a1.29 1.29 0 0 1 1.29 1.16l0.65 6.88a1.72 1.72 0 0 1 -1.72 1.85H5.98a1.72 1.72 0 0 1 -1.72 -1.85l0.65 -6.88A1.29 1.29 0 0 1 6.19 9.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 12.65Q12 15.01 19.32 12.65' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 9.42h11.62a1.29 1.29 0 0 1 1.29 1.16l0.65 6.88a1.72 1.72 0 0 1 -1.72 1.85H5.98a1.72 1.72 0 0 1 -1.72 -1.85l0.65 -6.88A1.29 1.29 0 0 1 6.19 9.42z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.99 9.42V7.7a3.01 3.01 0 0 1 6.02 0v1.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.19 9.42h11.62a1.29 1.29 0 0 1 1.29 1.16l0.65 6.88a1.72 1.72 0 0 1 -1.72 1.85H5.98a1.72 1.72 0 0 1 -1.72 -1.85l0.65 -6.88A1.29 1.29 0 0 1 6.19 9.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 9.42h11.62a1.29 1.29 0 0 1 1.29 1.16l0.65 6.88a1.72 1.72 0 0 1 -1.72 1.85H5.98a1.72 1.72 0 0 1 -1.72 -1.85l0.65 -6.88A1.29 1.29 0 0 1 6.19 9.42z'/><path d='M8.99 9.42V7.7a3.01 3.01 0 0 1 6.02 0v1.72'/><path d='M4.9 12.65Q12 15.01 19.1 12.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
