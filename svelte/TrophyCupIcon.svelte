<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
