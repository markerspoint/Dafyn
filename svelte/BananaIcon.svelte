<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.79 14.03c4.99 2 10.73 -0.5 12.72 -6.49 0.4 -1.2 1.4 -1.75 2.59 -1.5 0.9 5.49 -1.6 10.98 -6.84 12.97-3.24 1.25 -6.74 0.75 -9.23 -1.25-1 -0.8 -0.5 -4.24 0.75 -3.74z'/><path d='M20.1 6.04l0.4 -1.75'/><path d='M7.53 17.27c3.49 0.75 7.48 -0.75 9.73 -4.24'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.53 17.27c3.49 0.75 7.48 -0.75 9.73 -4.24' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.79 14.03c4.99 2 10.73 -0.5 12.72 -6.49 0.4 -1.2 1.4 -1.75 2.59 -1.5 0.9 5.49 -1.6 10.98 -6.84 12.97-3.24 1.25 -6.74 0.75 -9.23 -1.25-1 -0.8 -0.5 -4.24 0.75 -3.74z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.1 6.04l0.4 -1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.79 14.03c4.99 2 10.73 -0.5 12.72 -6.49 0.4 -1.2 1.4 -1.75 2.59 -1.5 0.9 5.49 -1.6 10.98 -6.84 12.97-3.24 1.25 -6.74 0.75 -9.23 -1.25-1 -0.8 -0.5 -4.24 0.75 -3.74z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.79 14.03c4.99 2 10.73 -0.5 12.72 -6.49 0.4 -1.2 1.4 -1.75 2.59 -1.5 0.9 5.49 -1.6 10.98 -6.84 12.97-3.24 1.25 -6.74 0.75 -9.23 -1.25-1 -0.8 -0.5 -4.24 0.75 -3.74z'/><path d='M20.1 6.04l0.4 -1.75'/><path d='M7.53 17.27c3.49 0.75 7.48 -0.75 9.73 -4.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
