<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5A3 3 0 0 1 6.5 6.5h6a3 3 0 0 1 3 3v11l-3-1.5-3 1.5-3-1.5-3 1.5z'/><path d='M7 11h5M7 14.5h3'/><path d='M9 3.5h8a3 3 0 0 1 3 3V18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 11h5M7 14.5h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5A3 3 0 0 1 6.5 6.5h6a3 3 0 0 1 3 3v11l-3-1.5-3 1.5-3-1.5-3 1.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5h8a3 3 0 0 1 3 3V18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.5A3 3 0 0 1 6.5 6.5h6a3 3 0 0 1 3 3v11l-3-1.5-3 1.5-3-1.5-3 1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5A3 3 0 0 1 6.5 6.5h6a3 3 0 0 1 3 3v11l-3-1.5-3 1.5-3-1.5-3 1.5z'/><path d='M7 11h5M7 14.5h3'/><path d='M9 3.5h8a3 3 0 0 1 3 3V18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
