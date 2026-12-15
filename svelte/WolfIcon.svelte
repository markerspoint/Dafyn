<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-3-1-5.5-2.5-7l.25-3.5L18 4.5a.6.6 0 0 0-1-.4l-3.25 3.4c-2.25 0-4 .75-5.25 2.25L4.25 11a1 1 0 0 0-.5 1.5c.75 1.25 2 2 3.5 2h2.5l.25 1.5L9 21z'/><path d='M6 13h3'/><path d='M12.75 10v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 13h3'/><path d='M12.75 10v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-3-1-5.5-2.5-7l.25-3.5L18 4.5a.6.6 0 0 0-1-.4l-3.25 3.4c-2.25 0-4 .75-5.25 2.25L4.25 11a1 1 0 0 0-.5 1.5c.75 1.25 2 2 3.5 2h2.5l.25 1.5L9 21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.5 21c0-3-1-5.5-2.5-7l.25-3.5L18 4.5a.6.6 0 0 0-1-.4l-3.25 3.4c-2.25 0-4 .75-5.25 2.25L4.25 11a1 1 0 0 0-.5 1.5c.75 1.25 2 2 3.5 2h2.5l.25 1.5L9 21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-3-1-5.5-2.5-7l.25-3.5L18 4.5a.6.6 0 0 0-1-.4l-3.25 3.4c-2.25 0-4 .75-5.25 2.25L4.25 11a1 1 0 0 0-.5 1.5c.75 1.25 2 2 3.5 2h2.5l.25 1.5L9 21z'/><path d='M6 13h3'/><path d='M12.75 10v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
