<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 8h12a3.5 3.5 0 0 1 3.5 3.5v2.75A3.25 3.25 0 0 1 18.25 17.5h-2a2 2 0 0 1-1.7-.95l-1.25-2a1.5 1.5 0 0 0-2.6 0l-1.25 2a2 2 0 0 1-1.7.95h-2A3.25 3.25 0 0 1 2.5 14.25V11.5A3.5 3.5 0 0 1 6 8z'/><path d='M6.5 11.75h2.5M15 11.75h2.5'/><path d='M7.5 8c1-2 2.6-3.25 4.5-3.25S15.5 6 16.5 8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 11.75h2.5M15 11.75h2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 8h12a3.5 3.5 0 0 1 3.5 3.5v2.75A3.25 3.25 0 0 1 18.25 17.5h-2a2 2 0 0 1-1.7-.95l-1.25-2a1.5 1.5 0 0 0-2.6 0l-1.25 2a2 2 0 0 1-1.7.95h-2A3.25 3.25 0 0 1 2.5 14.25V11.5A3.5 3.5 0 0 1 6 8z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8c1-2 2.6-3.25 4.5-3.25S15.5 6 16.5 8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 8h12a3.5 3.5 0 0 1 3.5 3.5v2.75A3.25 3.25 0 0 1 18.25 17.5h-2a2 2 0 0 1-1.7-.95l-1.25-2a1.5 1.5 0 0 0-2.6 0l-1.25 2a2 2 0 0 1-1.7.95h-2A3.25 3.25 0 0 1 2.5 14.25V11.5A3.5 3.5 0 0 1 6 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 8h12a3.5 3.5 0 0 1 3.5 3.5v2.75A3.25 3.25 0 0 1 18.25 17.5h-2a2 2 0 0 1-1.7-.95l-1.25-2a1.5 1.5 0 0 0-2.6 0l-1.25 2a2 2 0 0 1-1.7.95h-2A3.25 3.25 0 0 1 2.5 14.25V11.5A3.5 3.5 0 0 1 6 8z'/><path d='M6.5 11.75h2.5M15 11.75h2.5'/><path d='M7.5 8c1-2 2.6-3.25 4.5-3.25S15.5 6 16.5 8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
