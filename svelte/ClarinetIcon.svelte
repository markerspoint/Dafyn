<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.5h2.5l.5 3V15.5l2 3.5a1 1 0 0 1-.85 1.5h-5.8a1 1 0 0 1-.85-1.5l2-3.5V5.5z' transform='rotate(30 12 12)'/><path d='M10.25 6.5h3.5M12 9.75h.01M12 12.5h.01M12 15.25h.01' transform='rotate(30 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 6.5h3.5' stroke-width='1.5' transform='rotate(30 12 12)'/><path d='M12 9.75h.01M12 12.5h.01M12 15.25h.01' transform='rotate(30 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.5h2.5l.5 3V15.5l2 3.5a1 1 0 0 1-.85 1.5h-5.8a1 1 0 0 1-.85-1.5l2-3.5V5.5z' transform='rotate(30 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 2.5h2.5l.5 3V15.5l2 3.5a1 1 0 0 1-.85 1.5h-5.8a1 1 0 0 1-.85-1.5l2-3.5V5.5z' transform='rotate(30 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.5h2.5l.5 3V15.5l2 3.5a1 1 0 0 1-.85 1.5h-5.8a1 1 0 0 1-.85-1.5l2-3.5V5.5z' transform='rotate(30 12 12)'/><path d='M10.25 6.5h3.5M12 9.75h.01M12 12.5h.01M12 15.25h.01' transform='rotate(30 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
