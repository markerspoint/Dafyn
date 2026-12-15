<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 3.5h6.71a2.68 2.68 0 0 1 2.68 2.68v11.63a2.68 2.68 0 0 1 -2.68 2.68h-8.05a2.68 2.68 0 0 1 -2.68 -2.68V8.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.88 6.86v2.24M13.34 6.86v2.24M15.8 6.86v2.24'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.32 3.5h6.71a2.68 2.68 0 0 1 2.68 2.68v11.63a2.68 2.68 0 0 1 -2.68 2.68h-8.05a2.68 2.68 0 0 1 -2.68 -2.68V8.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.88 6.86v2.24M13.34 6.86v2.24M15.8 6.86v2.24'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 3.5h6.71a2.68 2.68 0 0 1 2.68 2.68v11.63a2.68 2.68 0 0 1 -2.68 2.68h-8.05a2.68 2.68 0 0 1 -2.68 -2.68V8.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.32 3.5h6.71a2.68 2.68 0 0 1 2.68 2.68v11.63a2.68 2.68 0 0 1 -2.68 2.68h-8.05a2.68 2.68 0 0 1 -2.68 -2.68V8.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 3.5h6.71a2.68 2.68 0 0 1 2.68 2.68v11.63a2.68 2.68 0 0 1 -2.68 2.68h-8.05a2.68 2.68 0 0 1 -2.68 -2.68V8.42z'/><path d='M10.88 6.86v2.24M13.34 6.86v2.24M15.8 6.86v2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
