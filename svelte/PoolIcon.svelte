<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 15.66c1.29 0 1.29 -0.86 2.58 -0.86s1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86v1.94a1.72 1.72 0 0 1 -1.72 1.72H5.97a1.72 1.72 0 0 1 -1.72 -1.72z'/><path d='M8.56 13.08V6.83a2.15 2.15 0 0 1 4.31 0M13.72 13.08V6.83a2.15 2.15 0 0 1 4.31 0M8.56 9.85h5.17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 15.66c1.29 0 1.29 -0.86 2.58 -0.86s1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86v1.94a1.72 1.72 0 0 1 -1.72 1.72H5.97a1.72 1.72 0 0 1 -1.72 -1.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.56 13.08V6.83a2.15 2.15 0 0 1 4.31 0M13.72 13.08V6.83a2.15 2.15 0 0 1 4.31 0M8.56 9.85h5.17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 15.66c1.29 0 1.29 -0.86 2.58 -0.86s1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86v1.94a1.72 1.72 0 0 1 -1.72 1.72H5.97a1.72 1.72 0 0 1 -1.72 -1.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 15.66c1.29 0 1.29 -0.86 2.58 -0.86s1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86 1.29 -0.86 2.58 -0.86 1.29 0.86 2.58 0.86v1.94a1.72 1.72 0 0 1 -1.72 1.72H5.97a1.72 1.72 0 0 1 -1.72 -1.72z'/><path d='M8.56 13.08V6.83a2.15 2.15 0 0 1 4.31 0M13.72 13.08V6.83a2.15 2.15 0 0 1 4.31 0M8.56 9.85h5.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
