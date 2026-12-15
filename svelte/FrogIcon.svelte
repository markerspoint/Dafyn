<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8.75a2.85 2.85 0 0 1 5.6-.75h3.8a2.85 2.85 0 0 1 5.6.75c.95.95 1.5 2.35 1.5 3.75 0 4.5-4 7.75-9 7.75s-9-3.25-9-7.75c0-1.4.55-2.8 1.5-3.75z'/><path d='M8.5 15c2 1.5 5 1.5 7 0'/><path d='M7.35 8.75v0.01M16.65 8.75v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 15c2 1.5 5 1.5 7 0'/><path d='M7.35 8.75v0.01M16.65 8.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8.75a2.85 2.85 0 0 1 5.6-.75h3.8a2.85 2.85 0 0 1 5.6.75c.95.95 1.5 2.35 1.5 3.75 0 4.5-4 7.75-9 7.75s-9-3.25-9-7.75c0-1.4.55-2.8 1.5-3.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 8.75a2.85 2.85 0 0 1 5.6-.75h3.8a2.85 2.85 0 0 1 5.6.75c.95.95 1.5 2.35 1.5 3.75 0 4.5-4 7.75-9 7.75s-9-3.25-9-7.75c0-1.4.55-2.8 1.5-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8.75a2.85 2.85 0 0 1 5.6-.75h3.8a2.85 2.85 0 0 1 5.6.75c.95.95 1.5 2.35 1.5 3.75 0 4.5-4 7.75-9 7.75s-9-3.25-9-7.75c0-1.4.55-2.8 1.5-3.75z'/><path d='M8.5 15c2 1.5 5 1.5 7 0'/><path d='M7.35 8.75v0.01M16.65 8.75v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
