<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.66 3.41h9.12a1.07 1.07 0 0 1 0.86 1.72l-4.62 6.07v6.98l-3.22 2.15v-9.12L9.8 5.13a1.07 1.07 0 0 1 0.86 -1.72z'/><path d='M2.88 4.75h3.22M2.88 10.39h5.37M2.88 16.03h6.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.66 3.41h9.12a1.07 1.07 0 0 1 0.86 1.72l-4.62 6.07v6.98l-3.22 2.15v-9.12L9.8 5.13a1.07 1.07 0 0 1 0.86 -1.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.66 3.41h9.12a1.07 1.07 0 0 1 0.86 1.72l-4.62 6.07v6.98l-3.22 2.15v-9.12L9.8 5.13a1.07 1.07 0 0 1 0.86 -1.72z'/><path d='M2.88 4.75h3.22M2.88 10.39h5.37M2.88 16.03h6.44'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
