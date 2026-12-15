<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.35' cy='13.89' r='6.61'/><rect x='12.71' y='6.57' width='4.25' height='3.31' rx='1.18' transform='rotate(45 14.84 8.22)'/><path d='M16.02 7.04c0.71 -1.89 2.12 -3.31 4.25 -3.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.81 13.18a3.54 3.54 0 0 1 2.83 -2.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.35' cy='13.89' r='6.61'/><rect x='12.71' y='6.57' width='4.25' height='3.31' rx='1.18' transform='rotate(45 14.84 8.22)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 13.18a3.54 3.54 0 0 1 2.83 -2.83' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.35' cy='13.89' r='6.61'/><rect x='12.71' y='6.57' width='4.25' height='3.31' rx='1.18' transform='rotate(45 14.84 8.22)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.02 7.04c0.71 -1.89 2.12 -3.31 4.25 -3.54'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.35' cy='13.89' r='6.61'/><rect x='12.71' y='6.57' width='4.25' height='3.31' rx='1.18' transform='rotate(45 14.84 8.22)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.35' cy='13.89' r='6.61'/><rect x='12.71' y='6.57' width='4.25' height='3.31' rx='1.18' transform='rotate(45 14.84 8.22)'/><path d='M16.02 7.04c0.71 -1.89 2.12 -3.31 4.25 -3.54'/><path d='M6.81 13.18a3.54 3.54 0 0 1 2.83 -2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
