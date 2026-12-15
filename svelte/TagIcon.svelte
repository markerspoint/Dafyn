<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.55v5.02a2.43 2.43 0 0 0 0.71 1.72l7.4 7.4a2.43 2.43 0 0 0 3.45 0l4.72 -4.72a2.43 2.43 0 0 0 0 -3.45l-7.4 -7.4A2.43 2.43 0 0 0 10.66 3.6H5.45a1.95 1.95 0 0 0 -1.95 1.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='7.88' cy='7.98' r='1.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 5.55v5.02a2.43 2.43 0 0 0 0.71 1.72l7.4 7.4a2.43 2.43 0 0 0 3.45 0l4.72 -4.72a2.43 2.43 0 0 0 0 -3.45l-7.4 -7.4A2.43 2.43 0 0 0 10.66 3.6H5.45a1.95 1.95 0 0 0 -1.95 1.95z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.88' cy='7.98' r='1.22' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.55v5.02a2.43 2.43 0 0 0 0.71 1.72l7.4 7.4a2.43 2.43 0 0 0 3.45 0l4.72 -4.72a2.43 2.43 0 0 0 0 -3.45l-7.4 -7.4A2.43 2.43 0 0 0 10.66 3.6H5.45a1.95 1.95 0 0 0 -1.95 1.95z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.55v5.02a2.43 2.43 0 0 0 0.71 1.72l7.4 7.4a2.43 2.43 0 0 0 3.45 0l4.72 -4.72a2.43 2.43 0 0 0 0 -3.45l-7.4 -7.4A2.43 2.43 0 0 0 10.66 3.6H5.45a1.95 1.95 0 0 0 -1.95 1.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.55v5.02a2.43 2.43 0 0 0 0.71 1.72l7.4 7.4a2.43 2.43 0 0 0 3.45 0l4.72 -4.72a2.43 2.43 0 0 0 0 -3.45l-7.4 -7.4A2.43 2.43 0 0 0 10.66 3.6H5.45a1.95 1.95 0 0 0 -1.95 1.95z'/><circle cx='7.88' cy='7.98' r='1.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
