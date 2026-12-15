<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.94 20.5c0 -2.99 -1 -5.48 -2.49 -6.98l0.25 -3.49L18.44 4.05a0.6 0.6 0 0 0 -1 -0.4l-3.24 3.39c-2.24 0 -3.99 0.75 -5.23 2.24L4.74 10.53a1 1 0 0 0 -0.5 1.5c0.75 1.25 1.99 1.99 3.49 1.99h2.49l0.25 1.5L9.47 20.5z'/><path d='M6.48 12.53h2.99'/><path d='M13.21 9.54v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.48 12.53h2.99'/><path d='M13.21 9.54v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.94 20.5c0 -2.99 -1 -5.48 -2.49 -6.98l0.25 -3.49L18.44 4.05a0.6 0.6 0 0 0 -1 -0.4l-3.24 3.39c-2.24 0 -3.99 0.75 -5.23 2.24L4.74 10.53a1 1 0 0 0 -0.5 1.5c0.75 1.25 1.99 1.99 3.49 1.99h2.49l0.25 1.5L9.47 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.94 20.5c0 -2.99 -1 -5.48 -2.49 -6.98l0.25 -3.49L18.44 4.05a0.6 0.6 0 0 0 -1 -0.4l-3.24 3.39c-2.24 0 -3.99 0.75 -5.23 2.24L4.74 10.53a1 1 0 0 0 -0.5 1.5c0.75 1.25 1.99 1.99 3.49 1.99h2.49l0.25 1.5L9.47 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.94 20.5c0 -2.99 -1 -5.48 -2.49 -6.98l0.25 -3.49L18.44 4.05a0.6 0.6 0 0 0 -1 -0.4l-3.24 3.39c-2.24 0 -3.99 0.75 -5.23 2.24L4.74 10.53a1 1 0 0 0 -0.5 1.5c0.75 1.25 1.99 1.99 3.49 1.99h2.49l0.25 1.5L9.47 20.5z'/><path d='M6.48 12.53h2.99'/><path d='M13.21 9.54v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
