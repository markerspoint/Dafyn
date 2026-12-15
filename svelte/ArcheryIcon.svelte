<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 2.88c5.57 2.03 8.87 5.32 8.87 9.12s-3.3 7.1 -8.87 9.12V2.88M3.38 12H17.57M2.88 9.21 5.41 12 2.88 14.79'/><path d='M17.07 9.21 21.12 12l-4.06 2.79z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.07 9.21 21.12 12l-4.06 2.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 2.88c5.57 2.03 8.87 5.32 8.87 9.12s-3.3 7.1 -8.87 9.12V2.88M3.38 12H17.57M2.88 9.21 5.41 12 2.88 14.79'/><path d='M17.07 9.21 21.12 12l-4.06 2.79z'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
