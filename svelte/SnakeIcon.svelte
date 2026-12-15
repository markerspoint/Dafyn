<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.13 19.21H14.91A4.42 4.42 0 0 0 14.91 10.37H9.33A1.16 1.16 0 0 1 9.33 8.04h7.45a1.63 1.63 0 0 0 0 -3.26H9.33A4.42 4.42 0 0 0 9.33 13.63h5.59a1.16 1.16 0 0 1 0 2.33H5.13a1.63 1.63 0 0 0 0 3.26z'/><path d='M16.31 6.41v0.01'/><path d='M18.41 6.41h2.1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.13 19.21H14.91A4.42 4.42 0 0 0 14.91 10.37H9.33A1.16 1.16 0 0 1 9.33 8.04h7.45a1.63 1.63 0 0 0 0 -3.26H9.33A4.42 4.42 0 0 0 9.33 13.63h5.59a1.16 1.16 0 0 1 0 2.33H5.13a1.63 1.63 0 0 0 0 3.26z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.31 6.41v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.13 19.21H14.91A4.42 4.42 0 0 0 14.91 10.37H9.33A1.16 1.16 0 0 1 9.33 8.04h7.45a1.63 1.63 0 0 0 0 -3.26H9.33A4.42 4.42 0 0 0 9.33 13.63h5.59a1.16 1.16 0 0 1 0 2.33H5.13a1.63 1.63 0 0 0 0 3.26z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.41 6.41h2.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.13 19.21H14.91A4.42 4.42 0 0 0 14.91 10.37H9.33A1.16 1.16 0 0 1 9.33 8.04h7.45a1.63 1.63 0 0 0 0 -3.26H9.33A4.42 4.42 0 0 0 9.33 13.63h5.59a1.16 1.16 0 0 1 0 2.33H5.13a1.63 1.63 0 0 0 0 3.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.13 19.21H14.91A4.42 4.42 0 0 0 14.91 10.37H9.33A1.16 1.16 0 0 1 9.33 8.04h7.45a1.63 1.63 0 0 0 0 -3.26H9.33A4.42 4.42 0 0 0 9.33 13.63h5.59a1.16 1.16 0 0 1 0 2.33H5.13a1.63 1.63 0 0 0 0 3.26z'/><path d='M16.31 6.41v0.01'/><path d='M18.41 6.41h2.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
