<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.7a2.58 2.58 0 0 1 2.58 -2.58h2.67a1.72 1.72 0 0 1 1.27 0.57L11.83 6.83H17.17a2.58 2.58 0 0 1 2.58 2.58v6.89a2.58 2.58 0 0 1 -2.58 2.58H6.83a2.58 2.58 0 0 1 -2.58 -2.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.12 11.14h4.31M10.71 14.58h5.17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 7.7a2.58 2.58 0 0 1 2.58 -2.58h2.67a1.72 1.72 0 0 1 1.27 0.57L11.83 6.83H17.17a2.58 2.58 0 0 1 2.58 2.58v6.89a2.58 2.58 0 0 1 -2.58 2.58H6.83a2.58 2.58 0 0 1 -2.58 -2.58z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.12 11.14h4.31M10.71 14.58h5.17'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.7a2.58 2.58 0 0 1 2.58 -2.58h2.67a1.72 1.72 0 0 1 1.27 0.57L11.83 6.83H17.17a2.58 2.58 0 0 1 2.58 2.58v6.89a2.58 2.58 0 0 1 -2.58 2.58H6.83a2.58 2.58 0 0 1 -2.58 -2.58z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 7.7a2.58 2.58 0 0 1 2.58 -2.58h2.67a1.72 1.72 0 0 1 1.27 0.57L11.83 6.83H17.17a2.58 2.58 0 0 1 2.58 2.58v6.89a2.58 2.58 0 0 1 -2.58 2.58H6.83a2.58 2.58 0 0 1 -2.58 -2.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.7a2.58 2.58 0 0 1 2.58 -2.58h2.67a1.72 1.72 0 0 1 1.27 0.57L11.83 6.83H17.17a2.58 2.58 0 0 1 2.58 2.58v6.89a2.58 2.58 0 0 1 -2.58 2.58H6.83a2.58 2.58 0 0 1 -2.58 -2.58z'/><path d='M8.12 11.14h4.31M10.71 14.58h5.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
