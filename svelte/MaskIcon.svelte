<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8c3.13 -1.57 9.39 -1.57 12.53 0v4.7a4.47 4.47 0 0 1 -4.47 4.47h-3.58a4.47 4.47 0 0 1 -4.47 -4.47z'/><path d='M5.74 8.23c-1.34 0 -2.24 0.89 -2.24 2.46S4.39 14.49 6.63 15.16M18.26 8.23c1.34 0 2.24 0.89 2.24 2.46s-0.89 3.8 -3.13 4.47'/><path d='M8.87 10.24h6.26M9.32 13.15h5.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 10.24h6.26M9.32 13.15h5.37' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8c3.13 -1.57 9.39 -1.57 12.53 0v4.7a4.47 4.47 0 0 1 -4.47 4.47h-3.58a4.47 4.47 0 0 1 -4.47 -4.47z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8.23c-1.34 0 -2.24 0.89 -2.24 2.46S4.39 14.49 6.63 15.16M18.26 8.23c1.34 0 2.24 0.89 2.24 2.46s-0.89 3.8 -3.13 4.47'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.74 8c3.13 -1.57 9.39 -1.57 12.53 0v4.7a4.47 4.47 0 0 1 -4.47 4.47h-3.58a4.47 4.47 0 0 1 -4.47 -4.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8c3.13 -1.57 9.39 -1.57 12.53 0v4.7a4.47 4.47 0 0 1 -4.47 4.47h-3.58a4.47 4.47 0 0 1 -4.47 -4.47z'/><path d='M5.74 8.23c-1.34 0 -2.24 0.89 -2.24 2.46S4.39 14.49 6.63 15.16M18.26 8.23c1.34 0 2.24 0.89 2.24 2.46s-0.89 3.8 -3.13 4.47'/><path d='M8.87 10.24h6.26M9.32 13.15h5.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
