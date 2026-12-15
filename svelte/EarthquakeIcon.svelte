<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 10.32c0 -0.57 0.26 -1.1 0.69 -1.46l3.97 -3.31a1.61 1.61 0 0 1 2.02 0l3.97 3.31c0.43 0.36 0.69 0.9 0.69 1.46v6.61a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89z'/><path d='M12.47 5.6 10.82 9.85l2.36 2.36-1.65 3.07 0.71 3.54'/><path d='M3.5 8.66v4.72M20.5 8.66v4.72'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.47 5.6 10.82 9.85l2.36 2.36-1.65 3.07 0.71 3.54' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 10.32c0 -0.57 0.26 -1.1 0.69 -1.46l3.97 -3.31a1.61 1.61 0 0 1 2.02 0l3.97 3.31c0.43 0.36 0.69 0.9 0.69 1.46v6.61a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.66v4.72M20.5 8.66v4.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.33 10.32c0 -0.57 0.26 -1.1 0.69 -1.46l3.97 -3.31a1.61 1.61 0 0 1 2.02 0l3.97 3.31c0.43 0.36 0.69 0.9 0.69 1.46v6.61a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 10.32c0 -0.57 0.26 -1.1 0.69 -1.46l3.97 -3.31a1.61 1.61 0 0 1 2.02 0l3.97 3.31c0.43 0.36 0.69 0.9 0.69 1.46v6.61a1.89 1.89 0 0 1 -1.89 1.89H8.22a1.89 1.89 0 0 1 -1.89 -1.89z'/><path d='M12.47 5.6 10.82 9.85l2.36 2.36-1.65 3.07 0.71 3.54'/><path d='M3.5 8.66v4.72M20.5 8.66v4.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
