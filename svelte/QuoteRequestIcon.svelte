<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9a4 4 0 0 1 4 4v6.25a4 4 0 0 1-4 4h-5l-3.9 3.1c-.5.4-1.1.05-1.1-.55v-2.7a4 4 0 0 1-3-3.85V7.5a4 4 0 0 1 4-4z'/><path d='M14.25 8.6c-.4-.6-1.15-1-2.1-1h-.4c-1.1 0-1.95.7-1.95 1.6 0 .85.65 1.3 1.6 1.5l1.2.25c.95.2 1.6.7 1.6 1.55 0 .9-.85 1.6-1.95 1.6h-.5c-.95 0-1.7-.4-2.1-1M12 6.25v1.25M12 13.85v1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 8.6c-.4-.6-1.15-1-2.1-1h-.4c-1.1 0-1.95.7-1.95 1.6 0 .85.65 1.3 1.6 1.5l1.2.25c.95.2 1.6.7 1.6 1.55 0 .9-.85 1.6-1.95 1.6h-.5c-.95 0-1.7-.4-2.1-1M12 6.25v1.25M12 13.85v1.25' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9a4 4 0 0 1 4 4v6.25a4 4 0 0 1-4 4h-5l-3.9 3.1c-.5.4-1.1.05-1.1-.55v-2.7a4 4 0 0 1-3-3.85V7.5a4 4 0 0 1 4-4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 3.5h9a4 4 0 0 1 4 4v6.25a4 4 0 0 1-4 4h-5l-3.9 3.1c-.5.4-1.1.05-1.1-.55v-2.7a4 4 0 0 1-3-3.85V7.5a4 4 0 0 1 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h9a4 4 0 0 1 4 4v6.25a4 4 0 0 1-4 4h-5l-3.9 3.1c-.5.4-1.1.05-1.1-.55v-2.7a4 4 0 0 1-3-3.85V7.5a4 4 0 0 1 4-4z'/><path d='M14.25 8.6c-.4-.6-1.15-1-2.1-1h-.4c-1.1 0-1.95.7-1.95 1.6 0 .85.65 1.3 1.6 1.5l1.2.25c.95.2 1.6.7 1.6 1.55 0 .9-.85 1.6-1.95 1.6h-.5c-.95 0-1.7-.4-2.1-1M12 6.25v1.25M12 13.85v1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
