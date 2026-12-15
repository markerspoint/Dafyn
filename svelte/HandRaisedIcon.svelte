<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 14.59V7.2a1.48 1.48 0 0 1 2.96 0V10.64 4.98a1.48 1.48 0 0 1 2.96 0V10.64 5.72a1.48 1.48 0 0 1 2.96 0v5.42V8.18a1.48 1.48 0 0 1 2.96 0V14.59a5.91 5.91 0 0 1 -5.91 5.91h-0.74a4.93 4.93 0 0 1 -4.04 -2.12L4.56 15.18a1.48 1.48 0 0 1 2.27 -1.87z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.82 7.2v3.2M13.77 5.72v4.68M16.73 8.18v2.96' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 14.59V7.2a1.48 1.48 0 0 1 2.96 0V10.64 4.98a1.48 1.48 0 0 1 2.96 0V10.64 5.72a1.48 1.48 0 0 1 2.96 0v5.42V8.18a1.48 1.48 0 0 1 2.96 0V14.59a5.91 5.91 0 0 1 -5.91 5.91h-0.74a4.93 4.93 0 0 1 -4.04 -2.12L4.56 15.18a1.48 1.48 0 0 1 2.27 -1.87z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.86 14.59V7.2a1.48 1.48 0 0 1 2.96 0V10.64 4.98a1.48 1.48 0 0 1 2.96 0V10.64 5.72a1.48 1.48 0 0 1 2.96 0v5.42V8.18a1.48 1.48 0 0 1 2.96 0V14.59a5.91 5.91 0 0 1 -5.91 5.91h-0.74a4.93 4.93 0 0 1 -4.04 -2.12L4.56 15.18a1.48 1.48 0 0 1 2.27 -1.87z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 14.59V7.2a1.48 1.48 0 0 1 2.96 0V10.64 4.98a1.48 1.48 0 0 1 2.96 0V10.64 5.72a1.48 1.48 0 0 1 2.96 0v5.42V8.18a1.48 1.48 0 0 1 2.96 0V14.59a5.91 5.91 0 0 1 -5.91 5.91h-0.74a4.93 4.93 0 0 1 -4.04 -2.12L4.56 15.18a1.48 1.48 0 0 1 2.27 -1.87z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
