<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.32v4.35a2.13 2.13 0 0 0 0.62 1.5l6.53 6.53a2.13 2.13 0 0 0 3.01 0l3.88 -3.88a2.13 2.13 0 0 0 0 -3.01l-6.53 -6.53a2.13 2.13 0 0 0 -1.5 -0.62H5.15A1.66 1.66 0 0 0 3.5 6.32z'/><circle cx='7.28' cy='8.45' r='1.18'/><path d='M13.2 4.67l6.62 6.62a2.37 2.37 0 0 1 0 3.31l-4.49 4.49'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.28' cy='8.45' r='1.18' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.32v4.35a2.13 2.13 0 0 0 0.62 1.5l6.53 6.53a2.13 2.13 0 0 0 3.01 0l3.88 -3.88a2.13 2.13 0 0 0 0 -3.01l-6.53 -6.53a2.13 2.13 0 0 0 -1.5 -0.62H5.15A1.66 1.66 0 0 0 3.5 6.32z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.2 4.67l6.62 6.62a2.37 2.37 0 0 1 0 3.31l-4.49 4.49'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.32v4.35a2.13 2.13 0 0 0 0.62 1.5l6.53 6.53a2.13 2.13 0 0 0 3.01 0l3.88 -3.88a2.13 2.13 0 0 0 0 -3.01l-6.53 -6.53a2.13 2.13 0 0 0 -1.5 -0.62H5.15A1.66 1.66 0 0 0 3.5 6.32z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.32v4.35a2.13 2.13 0 0 0 0.62 1.5l6.53 6.53a2.13 2.13 0 0 0 3.01 0l3.88 -3.88a2.13 2.13 0 0 0 0 -3.01l-6.53 -6.53a2.13 2.13 0 0 0 -1.5 -0.62H5.15A1.66 1.66 0 0 0 3.5 6.32z'/><circle cx='7.28' cy='8.45' r='1.18'/><path d='M13.2 4.67l6.62 6.62a2.37 2.37 0 0 1 0 3.31l-4.49 4.49'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
