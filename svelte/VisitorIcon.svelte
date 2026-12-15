<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.99' cy='6.8' r='3.31'/><path d='M11.64 19.79H3.85a6.14 6.14 0 0 1 7.79 -5.91'/><rect x='13.53' y='12.47' width='6.61' height='8.03' rx='1.89'/><path d='M15.42 16.01h2.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.99' cy='6.8' r='3.31'/><path d='M3.85 19.79a6.14 6.14 0 0 1 12.28 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='13.53' y='12.47' width='6.61' height='8.03' rx='1.89' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.99' cy='6.8' r='3.31'/><path d='M3.85 19.79a6.14 6.14 0 0 1 12.28 0z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='13.53' y='12.47' width='6.61' height='8.03' rx='1.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.99' cy='6.8' r='3.31'/><path d='M3.85 19.79a6.14 6.14 0 0 1 12.28 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.99' cy='6.8' r='3.31'/><path d='M11.64 19.79H3.85a6.14 6.14 0 0 1 7.79 -5.91'/><rect x='13.53' y='12.47' width='6.61' height='8.03' rx='1.89'/><path d='M15.42 16.01h2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
