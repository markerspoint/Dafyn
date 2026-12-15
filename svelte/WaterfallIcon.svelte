<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 16.09V8.34L7.26 4.89 10.28 6.62H13.72L16.74 4.89 19.75 8.34V16.09z'/><path d='M10.28 6.62v9.47M13.72 6.62v9.47'/><path d='M4.25 18.46c1.29 -0.86 2.58 -0.86 3.87 0s2.58 0.86 3.87 0 2.58 -0.86 3.87 0 2.58 0.86 3.87 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 16.09V8.34L7.26 4.89 10.28 6.62H13.72L16.74 4.89 19.75 8.34V16.09z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.28 6.62v9.47M13.72 6.62v9.47' stroke-width='1.6'/><path d='M12 8.77v4.31' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 16.09V8.34L7.26 4.89 10.28 6.62H13.72L16.74 4.89 19.75 8.34V16.09z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 18.46c1.29 -0.86 2.58 -0.86 3.87 0s2.58 0.86 3.87 0 2.58 -0.86 3.87 0 2.58 0.86 3.87 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 16.09V8.34L7.26 4.89 10.28 6.62H13.72L16.74 4.89 19.75 8.34V16.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 16.09V8.34L7.26 4.89 10.28 6.62H13.72L16.74 4.89 19.75 8.34V16.09z'/><path d='M10.28 6.62v9.47M13.72 6.62v9.47'/><path d='M4.25 18.46c1.29 -0.86 2.58 -0.86 3.87 0s2.58 0.86 3.87 0 2.58 -0.86 3.87 0 2.58 0.86 3.87 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
