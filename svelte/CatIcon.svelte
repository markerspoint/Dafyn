<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-4.7 0-8-2.6-8-6.75V5.6c0-.9 1.05-1.35 1.7-.75L9 7.6c1-.35 1.95-.5 3-.5s2 .15 3 .5l3.3-2.75c.65-.6 1.7-.15 1.7.75v8.15c0 4.15-3.3 6.75-8 6.75z'/><path d='M11.25 16.25h1.5'/><path d='M9 12.5v0.75M15 12.5v0.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 16.25h1.5'/><path d='M9 12.5v0.75M15 12.5v0.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-4.7 0-8-2.6-8-6.75V5.6c0-.9 1.05-1.35 1.7-.75L9 7.6c1-.35 1.95-.5 3-.5s2 .15 3 .5l3.3-2.75c.65-.6 1.7-.15 1.7.75v8.15c0 4.15-3.3 6.75-8 6.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-4.7 0-8-2.6-8-6.75V5.6c0-.9 1.05-1.35 1.7-.75L9 7.6c1-.35 1.95-.5 3-.5s2 .15 3 .5l3.3-2.75c.65-.6 1.7-.15 1.7.75v8.15c0 4.15-3.3 6.75-8 6.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-4.7 0-8-2.6-8-6.75V5.6c0-.9 1.05-1.35 1.7-.75L9 7.6c1-.35 1.95-.5 3-.5s2 .15 3 .5l3.3-2.75c.65-.6 1.7-.15 1.7.75v8.15c0 4.15-3.3 6.75-8 6.75z'/><path d='M11.25 16.25h1.5'/><path d='M9 12.5v0.75M15 12.5v0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
