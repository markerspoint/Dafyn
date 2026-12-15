<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.55 8.5Q21.32 7.93 20.55 7.36L15.92 3.94Q15.15 3.37 15.15 4.34L15.15 11.53Q15.15 12.49 15.92 11.92Z'/><path d='M15.15 7.93L9.24 7.93A6.17 6.17 0 0 0 9.24 20.28L14.61 20.28'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.96 8.74Q20.68 8.21 19.96 7.68L15.65 4.49Q14.93 3.96 14.93 4.86L14.93 11.56Q14.93 12.46 15.65 11.93Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.93 8.21L9.43 8.21A5.75 5.75 0 0 0 9.43 19.71L14.43 19.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.55 8.5Q21.32 7.93 20.55 7.36L15.92 3.94Q15.15 3.37 15.15 4.34L15.15 11.53Q15.15 12.49 15.92 11.92Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.55 8.5Q21.32 7.93 20.55 7.36L15.92 3.94Q15.15 3.37 15.15 4.34L15.15 11.53Q15.15 12.49 15.92 11.92Z'/><path d='M15.15 7.93L9.24 7.93A6.17 6.17 0 0 0 9.24 20.28L14.61 20.28'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.96 8.74Q20.68 8.21 19.96 7.68L15.65 4.49Q14.93 3.96 14.93 4.86L14.93 11.56Q14.93 12.46 15.65 11.93Z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.93 8.21L9.43 8.21A5.75 5.75 0 0 0 9.43 19.71L14.43 19.71'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.96 8.74Q20.68 8.21 19.96 7.68L15.65 4.49Q14.93 3.96 14.93 4.86L14.93 11.56Q14.93 12.46 15.65 11.93Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.93 8.21L9.43 8.21A5.75 5.75 0 0 0 9.43 19.71L14.43 19.71'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
