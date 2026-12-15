<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 19.65h15.1c0.72 0 1.19 -0.76 0.81 -1.39L13.24 6.31a1.43 1.43 0 0 0 -2.49 0L3.64 18.26c-0.38 0.62 0.1 1.39 0.81 1.39z'/><path d='M9.61 19.65 12 15.11l2.39 4.54'/><path d='M10.37 6.98 8.89 4.35M13.63 6.98l1.48 -2.63'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.45 19.65h15.1c0.72 0 1.19 -0.76 0.81 -1.39L13.24 6.31a1.43 1.43 0 0 0 -2.49 0L3.64 18.26c-0.38 0.62 0.1 1.39 0.81 1.39z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 19.65 12 15.11l2.39 4.54z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 19.65h15.1c0.72 0 1.19 -0.76 0.81 -1.39L13.24 6.31a1.43 1.43 0 0 0 -2.49 0L3.64 18.26c-0.38 0.62 0.1 1.39 0.81 1.39z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.37 6.98 8.89 4.35M13.63 6.98l1.48 -2.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.45 19.65h15.1c0.72 0 1.19 -0.76 0.81 -1.39L13.24 6.31a1.43 1.43 0 0 0 -2.49 0L3.64 18.26c-0.38 0.62 0.1 1.39 0.81 1.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 19.65h15.1c0.72 0 1.19 -0.76 0.81 -1.39L13.24 6.31a1.43 1.43 0 0 0 -2.49 0L3.64 18.26c-0.38 0.62 0.1 1.39 0.81 1.39z'/><path d='M9.61 19.65 12 15.11l2.39 4.54'/><path d='M10.37 6.98 8.89 4.35M13.63 6.98l1.48 -2.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
