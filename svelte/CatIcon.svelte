<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.96c-4.7 0 -8 -2.6 -8 -6.75V5.06c0 -0.9 1.05 -1.35 1.7 -0.75L9 7.06c1 -0.35 1.95 -0.5 3 -0.5s2 0.15 3 0.5l3.3 -2.75c0.65 -0.6 1.7 -0.15 1.7 0.75v8.15c0 4.15 -3.3 6.75 -8 6.75z'/><path d='M11.25 15.71h1.5'/><path d='M9 11.96v0.75M15 11.96v0.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 15.71h1.5'/><path d='M9 11.96v0.75M15 11.96v0.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.96c-4.7 0 -8 -2.6 -8 -6.75V5.06c0 -0.9 1.05 -1.35 1.7 -0.75L9 7.06c1 -0.35 1.95 -0.5 3 -0.5s2 0.15 3 0.5l3.3 -2.75c0.65 -0.6 1.7 -0.15 1.7 0.75v8.15c0 4.15 -3.3 6.75 -8 6.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 19.96c-4.7 0 -8 -2.6 -8 -6.75V5.06c0 -0.9 1.05 -1.35 1.7 -0.75L9 7.06c1 -0.35 1.95 -0.5 3 -0.5s2 0.15 3 0.5l3.3 -2.75c0.65 -0.6 1.7 -0.15 1.7 0.75v8.15c0 4.15 -3.3 6.75 -8 6.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.96c-4.7 0 -8 -2.6 -8 -6.75V5.06c0 -0.9 1.05 -1.35 1.7 -0.75L9 7.06c1 -0.35 1.95 -0.5 3 -0.5s2 0.15 3 0.5l3.3 -2.75c0.65 -0.6 1.7 -0.15 1.7 0.75v8.15c0 4.15 -3.3 6.75 -8 6.75z'/><path d='M11.25 15.71h1.5'/><path d='M9 11.96v0.75M15 11.96v0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
