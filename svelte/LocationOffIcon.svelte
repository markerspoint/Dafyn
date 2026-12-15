<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.67C11.43 20.67 10.91 20.39 10.57 19.91C7.63 15.83 5.35 12.7 5.35 9.75A6.65 6.65 0 0 1 18.65 9.75C18.65 12.7 16.37 15.83 13.43 19.91C13.09 20.39 12.57 20.67 12 20.67z'/><path d='M3.75 3.75l16.5 16.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75l16.5 16.5' stroke-width='5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.67C11.43 20.67 10.91 20.39 10.57 19.91C7.63 15.83 5.35 12.7 5.35 9.75A6.65 6.65 0 0 1 18.65 9.75C18.65 12.7 16.37 15.83 13.43 19.91C13.09 20.39 12.57 20.67 12 20.67z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75l16.5 16.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.67C11.43 20.67 10.91 20.39 10.57 19.91C7.63 15.83 5.35 12.7 5.35 9.75A6.65 6.65 0 0 1 18.65 9.75C18.65 12.7 16.37 15.83 13.43 19.91C13.09 20.39 12.57 20.67 12 20.67z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.67C11.43 20.67 10.91 20.39 10.57 19.91C7.63 15.83 5.35 12.7 5.35 9.75A6.65 6.65 0 0 1 18.65 9.75C18.65 12.7 16.37 15.83 13.43 19.91C13.09 20.39 12.57 20.67 12 20.67z'/><path d='M3.75 3.75l16.5 16.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
