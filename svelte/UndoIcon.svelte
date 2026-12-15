<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.04 8.74Q3.32 8.21 4.04 7.68L8.35 4.49Q9.07 3.96 9.07 4.86L9.07 11.56Q9.07 12.46 8.35 11.93Z'/><path d='M9.07 8.21L14.57 8.21A5.75 5.75 0 0 1 14.57 19.71L9.57 19.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.04 8.74Q3.32 8.21 4.04 7.68L8.35 4.49Q9.07 3.96 9.07 4.86L9.07 11.56Q9.07 12.46 8.35 11.93Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.07 8.21L14.57 8.21A5.75 5.75 0 0 1 14.57 19.71L9.57 19.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.04 8.74Q3.32 8.21 4.04 7.68L8.35 4.49Q9.07 3.96 9.07 4.86L9.07 11.56Q9.07 12.46 8.35 11.93Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.04 8.74Q3.32 8.21 4.04 7.68L8.35 4.49Q9.07 3.96 9.07 4.86L9.07 11.56Q9.07 12.46 8.35 11.93Z'/><path d='M9.07 8.21L14.57 8.21A5.75 5.75 0 0 1 14.57 19.71L9.57 19.71'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.04 8.74Q3.32 8.21 4.04 7.68L8.35 4.49Q9.07 3.96 9.07 4.86L9.07 11.56Q9.07 12.46 8.35 11.93Z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.07 8.21L14.57 8.21A5.75 5.75 0 0 1 14.57 19.71L9.57 19.71'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
