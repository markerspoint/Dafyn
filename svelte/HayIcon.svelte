<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 5.86a6.14 6.14 0 0 1 0 12.28H6.81A3.31 3.31 0 0 1 3.5 14.83V9.17a3.31 3.31 0 0 1 3.31 -3.31z'/><path d='M14.36 5.86a6.14 6.14 0 0 0 0 12.28'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='14.36' cy='12' r='2.6'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M14.36 5.86a6.14 6.14 0 0 1 0 12.28H6.81A3.31 3.31 0 0 1 3.5 14.83V9.17a3.31 3.31 0 0 1 3.31 -3.31z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 5.86a6.14 6.14 0 0 0 0 12.28'/><circle cx='14.36' cy='12' r='2.6' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 5.86a6.14 6.14 0 0 1 0 12.28H6.81A3.31 3.31 0 0 1 3.5 14.83V9.17a3.31 3.31 0 0 1 3.31 -3.31z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.36 5.86a6.14 6.14 0 0 1 0 12.28H6.81A3.31 3.31 0 0 1 3.5 14.83V9.17a3.31 3.31 0 0 1 3.31 -3.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 5.86a6.14 6.14 0 0 1 0 12.28H6.81A3.31 3.31 0 0 1 3.5 14.83V9.17a3.31 3.31 0 0 1 3.31 -3.31z'/><path d='M14.36 5.86a6.14 6.14 0 0 0 0 12.28'/><circle cx='14.36' cy='12' r='2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
