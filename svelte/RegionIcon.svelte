<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 6.32l4.5 -2.75 3.5 1.75 5.25 -1.25c0.75 -0.2 1.4 0.4 1.3 1.15l-0.55 4.1 1.6 3.4-2.6 2.6 0.35 3.1c0.1 0.85 -0.65 1.5 -1.45 1.25l-4.4 -1.4-3.85 2.05c-0.8 0.4 -1.7 -0.2 -1.65 -1.1l0.35 -4.7L3.57 13.17l1.95 -3.6z'/><circle cx='12.07' cy='11.57' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.07' cy='11.57' r='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 6.32l4.5 -2.75 3.5 1.75 5.25 -1.25c0.75 -0.2 1.4 0.4 1.3 1.15l-0.55 4.1 1.6 3.4-2.6 2.6 0.35 3.1c0.1 0.85 -0.65 1.5 -1.45 1.25l-4.4 -1.4-3.85 2.05c-0.8 0.4 -1.7 -0.2 -1.65 -1.1l0.35 -4.7L3.57 13.17l1.95 -3.6z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.82 6.32l4.5 -2.75 3.5 1.75 5.25 -1.25c0.75 -0.2 1.4 0.4 1.3 1.15l-0.55 4.1 1.6 3.4-2.6 2.6 0.35 3.1c0.1 0.85 -0.65 1.5 -1.45 1.25l-4.4 -1.4-3.85 2.05c-0.8 0.4 -1.7 -0.2 -1.65 -1.1l0.35 -4.7L3.57 13.17l1.95 -3.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 6.32l4.5 -2.75 3.5 1.75 5.25 -1.25c0.75 -0.2 1.4 0.4 1.3 1.15l-0.55 4.1 1.6 3.4-2.6 2.6 0.35 3.1c0.1 0.85 -0.65 1.5 -1.45 1.25l-4.4 -1.4-3.85 2.05c-0.8 0.4 -1.7 -0.2 -1.65 -1.1l0.35 -4.7L3.57 13.17l1.95 -3.6z'/><circle cx='12.07' cy='11.57' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
