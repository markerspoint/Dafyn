<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.03A3.64 3.64 0 0 1 7.39 7.39H13.21A3.64 3.64 0 0 1 16.86 11.03V13.95A3.64 3.64 0 0 1 13.21 17.59H9.81L5.93 20.5V17.29A3.64 3.64 0 0 1 3.74 13.95z'/><path d='M7.63 3.5h8.99a3.64 3.64 0 0 1 3.64 3.64v7.04'/><path d='M7.39 11.03h5.83M7.39 14.19h3.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 11.03h5.83M7.39 14.19h3.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.03A3.64 3.64 0 0 1 7.39 7.39H13.21A3.64 3.64 0 0 1 16.86 11.03V13.95A3.64 3.64 0 0 1 13.21 17.59H9.81L5.93 20.5V17.29A3.64 3.64 0 0 1 3.74 13.95z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.63 3.5h8.99a3.64 3.64 0 0 1 3.64 3.64v7.04'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.74 11.03A3.64 3.64 0 0 1 7.39 7.39H13.21A3.64 3.64 0 0 1 16.86 11.03V13.95A3.64 3.64 0 0 1 13.21 17.59H9.81L5.93 20.5V17.29A3.64 3.64 0 0 1 3.74 13.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.03A3.64 3.64 0 0 1 7.39 7.39H13.21A3.64 3.64 0 0 1 16.86 11.03V13.95A3.64 3.64 0 0 1 13.21 17.59H9.81L5.93 20.5V17.29A3.64 3.64 0 0 1 3.74 13.95z'/><path d='M7.63 3.5h8.99a3.64 3.64 0 0 1 3.64 3.64v7.04'/><path d='M7.39 11.03h5.83M7.39 14.19h3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
