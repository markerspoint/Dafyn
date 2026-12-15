<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z'/><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57'/><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z' transform='rotate(180 12 12)'/><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57' transform='rotate(180 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z'/><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57'/><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57' transform='rotate(180 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z'/><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z'/><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57'/><path d='M19.88 6.26Q20.58 6.76 19.88 7.25L16.27 9.84Q15.57 10.33 15.57 9.47L15.57 4.04Q15.57 3.19 16.27 3.68Z' transform='rotate(180 12 12)'/><path d='M3.9 12.48V10.57a3.81 3.81 0 0 1 3.81 -3.81H15.57' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
