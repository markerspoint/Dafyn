<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6.75A2.75 2.75 0 0 1 5.75 4h2.9a2 2 0 0 1 1.45.6l1.15 1.15h6.95A2.75 2.75 0 0 1 21 8.5v4'/><rect x='3' y='9.5' width='18' height='10.5' rx='3'/><path d='M9.5 15h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 9.5h13' stroke-width='1.5'/><path d='M9.5 15h5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6.75A2.75 2.75 0 0 1 5.75 4h2.9a2 2 0 0 1 1.45.6l1.15 1.15h6.95A2.75 2.75 0 0 1 21 8.5v4z'/><rect x='3' y='9.5' width='18' height='10.5' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 12.5V6.75A2.75 2.75 0 0 1 5.75 4h2.9a2 2 0 0 1 1.45.6l1.15 1.15h6.95A2.75 2.75 0 0 1 21 8.5v4z'/><rect x='3' y='9.5' width='18' height='10.5' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5V6.75A2.75 2.75 0 0 1 5.75 4h2.9a2 2 0 0 1 1.45.6l1.15 1.15h6.95A2.75 2.75 0 0 1 21 8.5v4'/><rect x='3' y='9.5' width='18' height='10.5' rx='3'/><path d='M9.5 15h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
