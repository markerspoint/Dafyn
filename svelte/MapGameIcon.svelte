<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.9a1 1 0 0 1 .65-.94L8.6 4.3a1.2 1.2 0 0 1 .8 0l5.2 1.9a1.2 1.2 0 0 0 .8 0l4.25-1.55a1 1 0 0 1 1.35.94V17.1a1 1 0 0 1-.65.94L15.4 19.7a1.2 1.2 0 0 1-.8 0l-5.2-1.9a1.2 1.2 0 0 0-.8 0l-4.25 1.55a1 1 0 0 1-1.35-.94z'/><path d='M13.75 8.75l3 3M16.75 8.75l-3 3'/><path d='M6.75 15.5h.01M9 14h.01M11.25 13.25h.01' stroke-width='2.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 8.75l3 3M16.75 8.75l-3 3'/><path d='M6.75 15.5h.01M9 14h.01M11.25 13.25h.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.9a1 1 0 0 1 .65-.94L8.6 4.3a1.2 1.2 0 0 1 .8 0l5.2 1.9a1.2 1.2 0 0 0 .8 0l4.25-1.55a1 1 0 0 1 1.35.94V17.1a1 1 0 0 1-.65.94L15.4 19.7a1.2 1.2 0 0 1-.8 0l-5.2-1.9a1.2 1.2 0 0 0-.8 0l-4.25 1.55a1 1 0 0 1-1.35-.94z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.9a1 1 0 0 1 .65-.94L8.6 4.3a1.2 1.2 0 0 1 .8 0l5.2 1.9a1.2 1.2 0 0 0 .8 0l4.25-1.55a1 1 0 0 1 1.35.94V17.1a1 1 0 0 1-.65.94L15.4 19.7a1.2 1.2 0 0 1-.8 0l-5.2-1.9a1.2 1.2 0 0 0-.8 0l-4.25 1.55a1 1 0 0 1-1.35-.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.9a1 1 0 0 1 .65-.94L8.6 4.3a1.2 1.2 0 0 1 .8 0l5.2 1.9a1.2 1.2 0 0 0 .8 0l4.25-1.55a1 1 0 0 1 1.35.94V17.1a1 1 0 0 1-.65.94L15.4 19.7a1.2 1.2 0 0 1-.8 0l-5.2-1.9a1.2 1.2 0 0 0-.8 0l-4.25 1.55a1 1 0 0 1-1.35-.94z'/><path d='M13.75 8.75l3 3M16.75 8.75l-3 3'/><path d='M6.75 15.5h.01M9 14h.01M11.25 13.25h.01' stroke-width='2.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
