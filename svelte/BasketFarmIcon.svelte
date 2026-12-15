<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.72h15.5l-1.41 6.93a2.74 2.74 0 0 1 -2.69 2.19H8.35a2.74 2.74 0 0 1 -2.69 -2.19z'/><path d='M7.44 9.72a4.56 4.56 0 0 1 9.12 0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.72 12.46v3.65M14.28 12.46v3.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 9.72h15.5l-1.41 6.93a2.74 2.74 0 0 1 -2.69 2.19H8.35a2.74 2.74 0 0 1 -2.69 -2.19z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.72 12.46v3.65M14.28 12.46v3.65'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.72h15.5l-1.41 6.93a2.74 2.74 0 0 1 -2.69 2.19H8.35a2.74 2.74 0 0 1 -2.69 -2.19z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.44 9.72a4.56 4.56 0 0 1 9.12 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.72h15.5l-1.41 6.93a2.74 2.74 0 0 1 -2.69 2.19H8.35a2.74 2.74 0 0 1 -2.69 -2.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.72h15.5l-1.41 6.93a2.74 2.74 0 0 1 -2.69 2.19H8.35a2.74 2.74 0 0 1 -2.69 -2.19z'/><path d='M9.72 12.46v3.65M14.28 12.46v3.65'/><path d='M7.44 9.72a4.56 4.56 0 0 1 9.12 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
