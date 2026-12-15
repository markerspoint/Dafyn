<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14a1.5 1.5 0 0 1-1.45-1.1L2.6 4.9A1.5 1.5 0 0 1 4.05 3h.7a1.5 1.5 0 0 1 1.2.6L9.5 7.5h8a3.25 3.25 0 0 1 0 6.5z'/><path d='M9.5 14 7.65 18.6a.75.75 0 0 0 .7 1.03h1.55a1 1 0 0 0 .78-.37L14.25 14'/><rect x='16' y='16.75' width='5' height='4.25' rx='1.25'/><path d='M14.75 10.75h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 10.75h3' stroke-width='1.6'/><path d='M18.5 16.75v1.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14a1.5 1.5 0 0 1-1.45-1.1L2.6 4.9A1.5 1.5 0 0 1 4.05 3h.7a1.5 1.5 0 0 1 1.2.6L9.5 7.5h8a3.25 3.25 0 0 1 0 6.5z'/><path d='M9.5 14 7.65 18.6a.75.75 0 0 0 .7 1.03h1.55a1 1 0 0 0 .78-.37L14.25 14z'/><rect x='16' y='16.75' width='5' height='4.25' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 14a1.5 1.5 0 0 1-1.45-1.1L2.6 4.9A1.5 1.5 0 0 1 4.05 3h.7a1.5 1.5 0 0 1 1.2.6L9.5 7.5h8a3.25 3.25 0 0 1 0 6.5z'/><path d='M9.5 14 7.65 18.6a.75.75 0 0 0 .7 1.03h1.55a1 1 0 0 0 .78-.37L14.25 14z'/><rect x='16' y='16.75' width='5' height='4.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14a1.5 1.5 0 0 1-1.45-1.1L2.6 4.9A1.5 1.5 0 0 1 4.05 3h.7a1.5 1.5 0 0 1 1.2.6L9.5 7.5h8a3.25 3.25 0 0 1 0 6.5z'/><path d='M9.5 14 7.65 18.6a.75.75 0 0 0 .7 1.03h1.55a1 1 0 0 0 .78-.37L14.25 14'/><rect x='16' y='16.75' width='5' height='4.25' rx='1.25'/><path d='M14.75 10.75h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
