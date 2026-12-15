<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.29H8.2L10.21 11.11 9.09 14.02 10.66 18.72h-5.37a1.79 1.79 0 0 1 -1.79 -1.79z'/><path d='M20.5 5.29h-4.7L14.01 10.22l0.89 3.13-1.57 5.37h5.37a1.79 1.79 0 0 0 1.79 -1.79z'/><path d='M5.51 10.44h2.24M16.47 13.12h2.24'/><path d='M10.66 18.72h2.68'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.51 10.44h2.24M16.47 13.12h2.24' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.29H8.2L10.21 11.11 9.09 14.02 10.66 18.72h-5.37a1.79 1.79 0 0 1 -1.79 -1.79z'/><path d='M20.5 5.29h-4.7L14.01 10.22l0.89 3.13-1.57 5.37h5.37a1.79 1.79 0 0 0 1.79 -1.79z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.66 18.72h2.68'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.29H8.2L10.21 11.11 9.09 14.02 10.66 18.72h-5.37a1.79 1.79 0 0 1 -1.79 -1.79z'/><path d='M20.5 5.29h-4.7L14.01 10.22l0.89 3.13-1.57 5.37h5.37a1.79 1.79 0 0 0 1.79 -1.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.29H8.2L10.21 11.11 9.09 14.02 10.66 18.72h-5.37a1.79 1.79 0 0 1 -1.79 -1.79z'/><path d='M20.5 5.29h-4.7L14.01 10.22l0.89 3.13-1.57 5.37h5.37a1.79 1.79 0 0 0 1.79 -1.79z'/><path d='M5.51 10.44h2.24M16.47 13.12h2.24'/><path d='M10.66 18.72h2.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
