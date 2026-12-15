<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='13.25' width='2.75' height='8.25' rx='1.25'/><path d='M5 14H7.75c.75 0 1.45.2 2.1.6l1.15.65H14a1.75 1.75 0 0 1 1.6 1.05l2.7-1.5a1.75 1.75 0 0 1 1.9 2.9l-4.6 3.15a4 4 0 0 1-2.25.65H5z'/><path d='M12 11.5 8.3 7.9A2.3 2.3 0 1 1 12 5.2a2.3 2.3 0 1 1 3.7 2.7z'/><path d='M15.6 16.3c0 1-.8 1.7-1.75 1.7h-3.1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.6 16.3c0 1-.8 1.7-1.75 1.7h-3.1' stroke-width='1.5'/><path d='M5 13v9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='13.25' width='2.75' height='8.25' rx='1.25'/><path d='M5 14H7.75c.75 0 1.45.2 2.1.6l1.15.65H14a1.75 1.75 0 0 1 1.6 1.05l2.7-1.5a1.75 1.75 0 0 1 1.9 2.9l-4.6 3.15a4 4 0 0 1-2.25.65H5z'/><path d='M12 11.5 8.3 7.9A2.3 2.3 0 1 1 12 5.2a2.3 2.3 0 1 1 3.7 2.7z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.25' y='13.25' width='2.75' height='8.25' rx='1.25'/><path d='M5 14H7.75c.75 0 1.45.2 2.1.6l1.15.65H14a1.75 1.75 0 0 1 1.6 1.05l2.7-1.5a1.75 1.75 0 0 1 1.9 2.9l-4.6 3.15a4 4 0 0 1-2.25.65H5z'/><path d='M12 11.5 8.3 7.9A2.3 2.3 0 1 1 12 5.2a2.3 2.3 0 1 1 3.7 2.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.25' y='13.25' width='2.75' height='8.25' rx='1.25'/><path d='M5 14H7.75c.75 0 1.45.2 2.1.6l1.15.65H14a1.75 1.75 0 0 1 1.6 1.05l2.7-1.5a1.75 1.75 0 0 1 1.9 2.9l-4.6 3.15a4 4 0 0 1-2.25.65H5z'/><path d='M12 11.5 8.3 7.9A2.3 2.3 0 1 1 12 5.2a2.3 2.3 0 1 1 3.7 2.7z'/><path d='M15.6 16.3c0 1-.8 1.7-1.75 1.7h-3.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
