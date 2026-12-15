<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.26 6.51A3.63 3.63 0 0 1 8.89 2.88h6.23a3.63 3.63 0 0 1 3.63 3.63v13.59c0 0.88 -1.04 1.35 -1.71 0.77L12 17.66l-5.03 3.22c-0.68 0.57 -1.71 0.11 -1.71 -0.77z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.72 6.89A3.38 3.38 0 0 1 9.1 3.5h5.8a3.38 3.38 0 0 1 3.38 3.38v12.66c0 0.82 -0.97 1.26 -1.59 0.72L12 17.27l-4.69 3c-0.63 0.53 -1.59 0.1 -1.59 -0.72z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.26 6.51A3.63 3.63 0 0 1 8.89 2.88h6.23a3.63 3.63 0 0 1 3.63 3.63v13.59c0 0.88 -1.04 1.35 -1.71 0.77L12 17.66l-5.03 3.22c-0.68 0.57 -1.71 0.11 -1.71 -0.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.26 6.51A3.63 3.63 0 0 1 8.89 2.88h6.23a3.63 3.63 0 0 1 3.63 3.63v13.59c0 0.88 -1.04 1.35 -1.71 0.77L12 17.66l-5.03 3.22c-0.68 0.57 -1.71 0.11 -1.71 -0.77z'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.72 6.89A3.38 3.38 0 0 1 9.1 3.5h5.8a3.38 3.38 0 0 1 3.38 3.38v12.66c0 0.82 -0.97 1.26 -1.59 0.72L12 17.27l-4.69 3c-0.63 0.53 -1.59 0.1 -1.59 -0.72z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.72 6.89A3.38 3.38 0 0 1 9.1 3.5h5.8a3.38 3.38 0 0 1 3.38 3.38v12.66c0 0.82 -0.97 1.26 -1.59 0.72L12 17.27l-4.69 3c-0.63 0.53 -1.59 0.1 -1.59 -0.72z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
