<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.68 12c0 -3.8 2.24 -6.26 5.82 -6.26 0 3.58 -2.24 6.26 -5.82 6.26z'/><path d='M3.5 9.76h6.49a2.24 2.24 0 1 0 -2.24 -2.24M3.5 13.79h10.29a2.46 2.46 0 1 1 -2.46 2.46'/><path d='M14.68 12l3.13 -3.13'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M14.68 12c0 -3.8 2.24 -6.26 5.82 -6.26 0 3.58 -2.24 6.26 -5.82 6.26z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.8 10.88l2.01 -2.01' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.68 12c0 -3.8 2.24 -6.26 5.82 -6.26 0 3.58 -2.24 6.26 -5.82 6.26z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.76h6.49a2.24 2.24 0 1 0 -2.24 -2.24M3.5 13.79h10.29a2.46 2.46 0 1 1 -2.46 2.46'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.68 12c0 -3.8 2.24 -6.26 5.82 -6.26 0 3.58 -2.24 6.26 -5.82 6.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.68 12c0 -3.8 2.24 -6.26 5.82 -6.26 0 3.58 -2.24 6.26 -5.82 6.26z'/><path d='M3.5 9.76h6.49a2.24 2.24 0 1 0 -2.24 -2.24M3.5 13.79h10.29a2.46 2.46 0 1 1 -2.46 2.46'/><path d='M14.68 12l3.13 -3.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
