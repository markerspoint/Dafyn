<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.77 4.88a1.42 1.42 0 0 1 2.46 0l7.1 12.88a1.42 1.42 0 0 1 -1.23 2.08H4.9a1.42 1.42 0 0 1 -1.23 -2.08z'/><path d='M12 5.63l2.84 14.21'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.79 14.16h10.42'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.77 4.88a1.42 1.42 0 0 1 2.46 0l7.1 12.88a1.42 1.42 0 0 1 -1.23 2.08H4.9a1.42 1.42 0 0 1 -1.23 -2.08z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.63l2.84 14.21' stroke-width='1.5'/><path d='M6.79 14.16h10.42' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.77 4.88a1.42 1.42 0 0 1 2.46 0l7.1 12.88a1.42 1.42 0 0 1 -1.23 2.08H4.9a1.42 1.42 0 0 1 -1.23 -2.08z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.77 4.88a1.42 1.42 0 0 1 2.46 0l7.1 12.88a1.42 1.42 0 0 1 -1.23 2.08H4.9a1.42 1.42 0 0 1 -1.23 -2.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.77 4.88a1.42 1.42 0 0 1 2.46 0l7.1 12.88a1.42 1.42 0 0 1 -1.23 2.08H4.9a1.42 1.42 0 0 1 -1.23 -2.08z'/><path d='M12 5.63l2.84 14.21'/><path d='M6.79 14.16h10.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
