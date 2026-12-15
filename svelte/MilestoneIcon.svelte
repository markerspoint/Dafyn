<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4h8.6a.9.9 0 0 1 .72 1.44L16.5 7.75l1.82 2.31a.9.9 0 0 1-.72 1.44H9z'/><path d='M9 4v15.5M3 19.5h18'/><path d='M11.5 7.75l1.25 1.25 2.25-2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 7.75l1 1 2-2.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4h8.6a.9.9 0 0 1 .72 1.44L16.5 7.75l1.82 2.31a.9.9 0 0 1-.72 1.44H9z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4v15.5M3 19.5h18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 4h8.6a.9.9 0 0 1 .72 1.44L16.5 7.75l1.82 2.31a.9.9 0 0 1-.72 1.44H9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4h8.6a.9.9 0 0 1 .72 1.44L16.5 7.75l1.82 2.31a.9.9 0 0 1-.72 1.44H9z'/><path d='M9 4v15.5M3 19.5h18'/><path d='M11.5 7.75l1.25 1.25 2.25-2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
