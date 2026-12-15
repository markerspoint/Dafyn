<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.26 2.88c0.68 0 1.26 0.42 1.46 1.04l1.15 3.45c0.2 0.62 0 1.3 -0.53 1.72L7.82 10.28a11.99 11.99 0 0 0 5.89 5.89l1.2 -1.51c0.42 -0.53 1.09 -0.73 1.72 -0.53l3.45 1.15c0.62 0.2 1.04 0.78 1.04 1.46V19.04a2.08 2.08 0 0 1 -2.08 2.08C10.43 21.12 2.88 13.57 2.88 4.97a2.08 2.08 0 0 1 2.08 -2.08z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.58 3.5c0.63 0 1.17 0.39 1.36 0.97l1.07 3.21c0.19 0.58 0 1.21 -0.49 1.6L8.11 10.4a11.17 11.17 0 0 0 5.49 5.49l1.12 -1.41c0.39 -0.49 1.02 -0.68 1.6 -0.49l3.21 1.07c0.58 0.19 0.97 0.73 0.97 1.36V18.56a1.94 1.94 0 0 1 -1.94 1.94C10.54 20.5 3.5 13.46 3.5 5.45a1.94 1.94 0 0 1 1.94 -1.94z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.26 2.88c0.68 0 1.26 0.42 1.46 1.04l1.15 3.45c0.2 0.62 0 1.3 -0.53 1.72L7.82 10.28a11.99 11.99 0 0 0 5.89 5.89l1.2 -1.51c0.42 -0.53 1.09 -0.73 1.72 -0.53l3.45 1.15c0.62 0.2 1.04 0.78 1.04 1.46V19.04a2.08 2.08 0 0 1 -2.08 2.08C10.43 21.12 2.88 13.57 2.88 4.97a2.08 2.08 0 0 1 2.08 -2.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.26 2.88c0.68 0 1.26 0.42 1.46 1.04l1.15 3.45c0.2 0.62 0 1.3 -0.53 1.72L7.82 10.28a11.99 11.99 0 0 0 5.89 5.89l1.2 -1.51c0.42 -0.53 1.09 -0.73 1.72 -0.53l3.45 1.15c0.62 0.2 1.04 0.78 1.04 1.46V19.04a2.08 2.08 0 0 1 -2.08 2.08C10.43 21.12 2.88 13.57 2.88 4.97a2.08 2.08 0 0 1 2.08 -2.08z'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.58 3.5c0.63 0 1.17 0.39 1.36 0.97l1.07 3.21c0.19 0.58 0 1.21 -0.49 1.6L8.11 10.4a11.17 11.17 0 0 0 5.49 5.49l1.12 -1.41c0.39 -0.49 1.02 -0.68 1.6 -0.49l3.21 1.07c0.58 0.19 0.97 0.73 0.97 1.36V18.56a1.94 1.94 0 0 1 -1.94 1.94C10.54 20.5 3.5 13.46 3.5 5.45a1.94 1.94 0 0 1 1.94 -1.94z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
