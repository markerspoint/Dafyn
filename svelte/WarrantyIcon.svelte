<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.21 3.64a2.32 2.32 0 0 1 1.57 0l4.91 1.81c0.74 0.28 1.25 0.97 1.25 1.76v4.26c0 4.31 -2.87 7.6 -6.95 9.03-4.08 -1.44 -6.95 -4.72 -6.95 -9.03V7.21c0 -0.79 0.51 -1.48 1.25 -1.76z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.99 11.93l2.08 2.08 3.94 -4.17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M11.21 3.64a2.32 2.32 0 0 1 1.57 0l4.91 1.81c0.74 0.28 1.25 0.97 1.25 1.76v4.26c0 4.31 -2.87 7.6 -6.95 9.03-4.08 -1.44 -6.95 -4.72 -6.95 -9.03V7.21c0 -0.79 0.51 -1.48 1.25 -1.76z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.99 11.93l2.08 2.08 3.94 -4.17' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.21 3.64a2.32 2.32 0 0 1 1.57 0l4.91 1.81c0.74 0.28 1.25 0.97 1.25 1.76v4.26c0 4.31 -2.87 7.6 -6.95 9.03-4.08 -1.44 -6.95 -4.72 -6.95 -9.03V7.21c0 -0.79 0.51 -1.48 1.25 -1.76z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.21 3.64a2.32 2.32 0 0 1 1.57 0l4.91 1.81c0.74 0.28 1.25 0.97 1.25 1.76v4.26c0 4.31 -2.87 7.6 -6.95 9.03-4.08 -1.44 -6.95 -4.72 -6.95 -9.03V7.21c0 -0.79 0.51 -1.48 1.25 -1.76z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.21 3.64a2.32 2.32 0 0 1 1.57 0l4.91 1.81c0.74 0.28 1.25 0.97 1.25 1.76v4.26c0 4.31 -2.87 7.6 -6.95 9.03-4.08 -1.44 -6.95 -4.72 -6.95 -9.03V7.21c0 -0.79 0.51 -1.48 1.25 -1.76z'/><path d='M8.99 11.93l2.08 2.08 3.94 -4.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
