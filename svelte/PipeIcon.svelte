<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 4.22h10.73a5.37 5.37 0 0 1 5.37 5.37v10.2H14.15v-8.59a1.07 1.07 0 0 0 -1.07 -1.07H3.95z'/><path d='M8.24 4.22v5.9M14.15 15.49h5.9'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.5 4.75h10a5 5 0 0 1 5 5v9.5H14v-8a1 1 0 0 0 -1 -1H4.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 4.75v5.5M14 15.25h5.5' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 4.75h10a5 5 0 0 1 5 5v9.5H14v-8a1 1 0 0 0 -1 -1H4.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.95 4.22h10.73a5.37 5.37 0 0 1 5.37 5.37v10.2H14.15v-8.59a1.07 1.07 0 0 0 -1.07 -1.07H3.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 4.22h10.73a5.37 5.37 0 0 1 5.37 5.37v10.2H14.15v-8.59a1.07 1.07 0 0 0 -1.07 -1.07H3.95z'/><path d='M8.24 4.22v5.9M14.15 15.49h5.9'/></g>", "color": "<g fill=\"#ddd6fe\" stroke=\"none\"><path d='M4.5 4.75h10a5 5 0 0 1 5 5v9.5H14v-8a1 1 0 0 0 -1 -1H4.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 4.75v5.5M14 15.25h5.5' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 4.75h10a5 5 0 0 1 5 5v9.5H14v-8a1 1 0 0 0 -1 -1H4.5z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
