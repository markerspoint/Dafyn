<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 9h13.5a1.5 1.5 0 0 1 1.5 1.35l.75 8a2 2 0 0 1-2 2.15H5a2 2 0 0 1-2-2.15l.75-8A1.5 1.5 0 0 1 5.25 9z'/><path d='M8.5 9V7a3.5 3.5 0 0 1 7 0v2'/><path d='M3.75 12.75Q12 15.5 20.25 12.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.75Q12 15.5 20.5 12.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 9h13.5a1.5 1.5 0 0 1 1.5 1.35l.75 8a2 2 0 0 1-2 2.15H5a2 2 0 0 1-2-2.15l.75-8A1.5 1.5 0 0 1 5.25 9z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9V7a3.5 3.5 0 0 1 7 0v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.25 9h13.5a1.5 1.5 0 0 1 1.5 1.35l.75 8a2 2 0 0 1-2 2.15H5a2 2 0 0 1-2-2.15l.75-8A1.5 1.5 0 0 1 5.25 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 9h13.5a1.5 1.5 0 0 1 1.5 1.35l.75 8a2 2 0 0 1-2 2.15H5a2 2 0 0 1-2-2.15l.75-8A1.5 1.5 0 0 1 5.25 9z'/><path d='M8.5 9V7a3.5 3.5 0 0 1 7 0v2'/><path d='M3.75 12.75Q12 15.5 20.25 12.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
