<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z'/><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75'/><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z' transform='rotate(180 12 12)'/><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75' transform='rotate(180 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z'/><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75'/><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75' transform='rotate(180 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z'/><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z'/><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75'/><path d='M20.27 5.98Q21 6.5 20.27 7.02L16.48 9.73Q15.75 10.25 15.75 9.35L15.75 3.65Q15.75 2.75 16.48 3.27Z' transform='rotate(180 12 12)'/><path d='M3.5 12.5V10.5a4 4 0 0 1 4-4H15.75' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
