<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75A5.75 5.75 0 0 1 8.75 7h1.5c3.6 0 6.25 2.25 7.25 5.5l2.2-2.4a.75.75 0 0 1 1.3.6l-.5 4.05.5 3.6a.75.75 0 0 1-1.3.6l-2.3-2.3C16.1 19.35 13.5 20 10.25 20H8.5A5.5 5.5 0 0 1 3 14.5z'/><path d='M3.75 15c2 1 5 1.25 7.5.5'/><path d='M7.25 11.5v0.01'/><path d='M9.5 5c0-1.25-.75-2-1.75-2.25M9.5 5c0-1.25.75-2 1.75-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 15c2 1 5 1.25 7.5.5'/><path d='M7.25 11.5v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75A5.75 5.75 0 0 1 8.75 7h1.5c3.6 0 6.25 2.25 7.25 5.5l2.2-2.4a.75.75 0 0 1 1.3.6l-.5 4.05.5 3.6a.75.75 0 0 1-1.3.6l-2.3-2.3C16.1 19.35 13.5 20 10.25 20H8.5A5.5 5.5 0 0 1 3 14.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 5c0-1.25-.75-2-1.75-2.25M9.5 5c0-1.25.75-2 1.75-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 12.75A5.75 5.75 0 0 1 8.75 7h1.5c3.6 0 6.25 2.25 7.25 5.5l2.2-2.4a.75.75 0 0 1 1.3.6l-.5 4.05.5 3.6a.75.75 0 0 1-1.3.6l-2.3-2.3C16.1 19.35 13.5 20 10.25 20H8.5A5.5 5.5 0 0 1 3 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75A5.75 5.75 0 0 1 8.75 7h1.5c3.6 0 6.25 2.25 7.25 5.5l2.2-2.4a.75.75 0 0 1 1.3.6l-.5 4.05.5 3.6a.75.75 0 0 1-1.3.6l-2.3-2.3C16.1 19.35 13.5 20 10.25 20H8.5A5.5 5.5 0 0 1 3 14.5z'/><path d='M3.75 15c2 1 5 1.25 7.5.5'/><path d='M7.25 11.5v0.01'/><path d='M9.5 5c0-1.25-.75-2-1.75-2.25M9.5 5c0-1.25.75-2 1.75-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
