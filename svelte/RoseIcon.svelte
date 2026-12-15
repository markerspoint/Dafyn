<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 8.55C7.07 5.57 9.13 3.5 11.89 3.5s4.82 2.07 4.82 5.05a4.82 4.82 0 0 1 -9.65 0z'/><path d='M11.89 17.74c0.69 -2.07 2.53 -3.22 5.05 -3.22-0.46 2.3 -2.53 3.45 -5.05 3.22z'/><path d='M8.9 9.24c1.61 1.61 4.36 1.61 5.97 0M10.28 6.03c0.46 1.15 2.76 1.15 3.22 0'/><path d='M11.89 13.38v7.12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 9.24c1.61 1.61 4.36 1.61 5.97 0M10.28 6.03c0.46 1.15 2.76 1.15 3.22 0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 8.55C7.07 5.57 9.13 3.5 11.89 3.5s4.82 2.07 4.82 5.05a4.82 4.82 0 0 1 -9.65 0z'/><path d='M11.89 17.74c0.69 -2.07 2.53 -3.22 5.05 -3.22-0.46 2.3 -2.53 3.45 -5.05 3.22z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.89 13.38v7.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.07 8.55C7.07 5.57 9.13 3.5 11.89 3.5s4.82 2.07 4.82 5.05a4.82 4.82 0 0 1 -9.65 0z'/><path d='M11.89 17.74c0.69 -2.07 2.53 -3.22 5.05 -3.22-0.46 2.3 -2.53 3.45 -5.05 3.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 8.55C7.07 5.57 9.13 3.5 11.89 3.5s4.82 2.07 4.82 5.05a4.82 4.82 0 0 1 -9.65 0z'/><path d='M11.89 17.74c0.69 -2.07 2.53 -3.22 5.05 -3.22-0.46 2.3 -2.53 3.45 -5.05 3.22z'/><path d='M8.9 9.24c1.61 1.61 4.36 1.61 5.97 0M10.28 6.03c0.46 1.15 2.76 1.15 3.22 0'/><path d='M11.89 13.38v7.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
