<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.68V13.28a6.75 6.75 0 0 1 13.51 0v1.4z'/><path d='M10.25 14.68h7.68c1.4 0 2.56 0.56 2.56 1.49 0 0.84 -0.84 1.3 -1.86 1.3h-8.38z'/><path d='M10.25 6.53c-1.16 1.86 -1.63 4.66 -1.63 8.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 14.68V13.28a6.75 6.75 0 0 1 13.51 0v1.4z'/><path d='M10.25 14.68h7.68c1.4 0 2.56 0.56 2.56 1.49 0 0.84 -0.84 1.3 -1.86 1.3h-8.38z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 6.53c-1.16 1.86 -1.63 4.66 -1.63 8.15' stroke-width='1.5'/><path d='M2.8 14.68h14.44' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.68V13.28a6.75 6.75 0 0 1 13.51 0v1.4z'/><path d='M10.25 14.68h7.68c1.4 0 2.56 0.56 2.56 1.49 0 0.84 -0.84 1.3 -1.86 1.3h-8.38z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14.68V13.28a6.75 6.75 0 0 1 13.51 0v1.4z'/><path d='M10.25 14.68h7.68c1.4 0 2.56 0.56 2.56 1.49 0 0.84 -0.84 1.3 -1.86 1.3h-8.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.68V13.28a6.75 6.75 0 0 1 13.51 0v1.4z'/><path d='M10.25 14.68h7.68c1.4 0 2.56 0.56 2.56 1.49 0 0.84 -0.84 1.3 -1.86 1.3h-8.38z'/><path d='M10.25 6.53c-1.16 1.86 -1.63 4.66 -1.63 8.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
