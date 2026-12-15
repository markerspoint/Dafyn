<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.11' y='7.28' width='8.97' height='7.32' rx='1.89'/><path d='M3.97 3.5h1.65a1.42 1.42 0 0 1 1.42 1.42V16.96h12.99'/><circle cx='7.99' cy='18.61' r='1.89'/><path d='M14.6 7.51v2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='10.11' y='7.28' width='8.97' height='7.32' rx='1.89'/><circle cx='7.99' cy='18.61' r='1.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.6 7.51v2.36' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.11' y='7.28' width='8.97' height='7.32' rx='1.89'/><circle cx='7.99' cy='18.61' r='1.89'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 3.5h1.65a1.42 1.42 0 0 1 1.42 1.42V16.96h12.99'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.11' y='7.28' width='8.97' height='7.32' rx='1.89'/><circle cx='7.99' cy='18.61' r='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.11' y='7.28' width='8.97' height='7.32' rx='1.89'/><path d='M3.97 3.5h1.65a1.42 1.42 0 0 1 1.42 1.42V16.96h12.99'/><circle cx='7.99' cy='18.61' r='1.89'/><path d='M14.6 7.51v2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
