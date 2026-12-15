<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.94' width='12.64' height='9.79' rx='2.45'/><path d='M7.11 7.31V7.72a2.45 2.45 0 0 1 2.45 -2.45h7.75a2.45 2.45 0 0 1 2.45 2.45v5.3a2.45 2.45 0 0 1 -2.45 2.45H16.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='10.57' cy='13.84' r='2.04'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='8.94' width='12.64' height='9.79' rx='2.45'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.57' cy='13.84' r='2.04'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.94' width='12.64' height='9.79' rx='2.45'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.11 7.31V7.72a2.45 2.45 0 0 1 2.45 -2.45h7.75a2.45 2.45 0 0 1 2.45 2.45v5.3a2.45 2.45 0 0 1 -2.45 2.45H16.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='8.94' width='12.64' height='9.79' rx='2.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.94' width='12.64' height='9.79' rx='2.45'/><circle cx='10.57' cy='13.84' r='2.04'/><path d='M7.11 7.31V7.72a2.45 2.45 0 0 1 2.45 -2.45h7.75a2.45 2.45 0 0 1 2.45 2.45v5.3a2.45 2.45 0 0 1 -2.45 2.45H16.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
