<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 3.85h0.94A1.65 1.65 0 0 1 7.99 5.51V7.87h8.03V5.51A1.65 1.65 0 0 1 17.67 3.85h0.94a1.89 1.89 0 0 1 1.89 1.89v7.79a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89V5.74a1.89 1.89 0 0 1 1.89 -1.89z'/><rect x='6.81' y='17.31' width='10.39' height='2.83' rx='1.42'/><path d='M7.99 7.87v7.56M16.01 7.87v7.56M3.5 11.64h17M12 11.64v3.78'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.99 7.87v7.56M16.01 7.87v7.56M3.5 11.64h17M12 11.64v3.78' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 3.85h0.94A1.65 1.65 0 0 1 7.99 5.51V7.87h8.03V5.51A1.65 1.65 0 0 1 17.67 3.85h0.94a1.89 1.89 0 0 1 1.89 1.89v7.79a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89V5.74a1.89 1.89 0 0 1 1.89 -1.89z'/><rect x='6.81' y='17.31' width='10.39' height='2.83' rx='1.42'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.39 3.85h0.94A1.65 1.65 0 0 1 7.99 5.51V7.87h8.03V5.51A1.65 1.65 0 0 1 17.67 3.85h0.94a1.89 1.89 0 0 1 1.89 1.89v7.79a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89V5.74a1.89 1.89 0 0 1 1.89 -1.89z'/><rect x='6.81' y='17.31' width='10.39' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 3.85h0.94A1.65 1.65 0 0 1 7.99 5.51V7.87h8.03V5.51A1.65 1.65 0 0 1 17.67 3.85h0.94a1.89 1.89 0 0 1 1.89 1.89v7.79a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89V5.74a1.89 1.89 0 0 1 1.89 -1.89z'/><rect x='6.81' y='17.31' width='10.39' height='2.83' rx='1.42'/><path d='M7.99 7.87v7.56M16.01 7.87v7.56M3.5 11.64h17M12 11.64v3.78'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
