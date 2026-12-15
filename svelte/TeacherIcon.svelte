<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.39' y='4.27' width='11.12' height='7.85' rx='1.53'/><path d='M11.57 9.71l1.96 -1.96 1.74 1.31 2.62 -2.62'/><circle cx='6.34' cy='12.11' r='1.96'/><path d='M3.5 19.74V18.43a3.05 3.05 0 0 1 3.05 -3.05h0.87A3.05 3.05 0 0 1 10.48 18.43v1.31'/><path d='M9.82 16.25l3.05 -3.27'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.57 9.71l1.96 -1.96 1.74 1.31 2.62 -2.62' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.39' y='4.27' width='11.12' height='7.85' rx='1.53'/><circle cx='6.34' cy='12.11' r='1.96'/><path d='M3.5 19.74V18.43a3.05 3.05 0 0 1 3.05 -3.05h0.87A3.05 3.05 0 0 1 10.48 18.43v1.31z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.82 16.25l3.05 -3.27'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.39' y='4.27' width='11.12' height='7.85' rx='1.53'/><circle cx='6.34' cy='12.11' r='1.96'/><path d='M3.5 19.74V18.43a3.05 3.05 0 0 1 3.05 -3.05h0.87A3.05 3.05 0 0 1 10.48 18.43v1.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.39' y='4.27' width='11.12' height='7.85' rx='1.53'/><path d='M11.57 9.71l1.96 -1.96 1.74 1.31 2.62 -2.62'/><circle cx='6.34' cy='12.11' r='1.96'/><path d='M3.5 19.74V18.43a3.05 3.05 0 0 1 3.05 -3.05h0.87A3.05 3.05 0 0 1 10.48 18.43v1.31'/><path d='M9.82 16.25l3.05 -3.27'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
