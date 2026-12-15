<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.59 3.63h10.34c0.86 0 1.37 0.97 0.86 1.67L18.22 7.69l1.57 2.38c0.51 0.71 0 1.67 -0.86 1.67H8.59z'/><path d='M8.59 19.59V2.88'/><path d='M6.3 18.38c-1.42 0.31 -2.28 0.77 -2.28 1.21 0 0.86 2.28 1.52 4.57 1.52s4.57 -0.66 4.57 -1.52c0 -0.46 -0.86 -0.92 -2.28 -1.21'/></g>", "solid": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.1 4.89h8.78c0.73 0 1.16 0.82 0.73 1.42L17.28 8.34l1.33 2.02c0.43 0.6 0 1.42 -0.73 1.42H9.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.1 18.45V4.25'/><path d='M7.16 17.42c-1.21 0.26 -1.94 0.65 -1.94 1.03 0 0.73 1.94 1.29 3.88 1.29s3.88 -0.56 3.88 -1.29c0 -0.39 -0.73 -0.78 -1.94 -1.03'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.59 3.63h10.34c0.86 0 1.37 0.97 0.86 1.67L18.22 7.69l1.57 2.38c0.51 0.71 0 1.67 -0.86 1.67H8.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.59 3.63h10.34c0.86 0 1.37 0.97 0.86 1.67L18.22 7.69l1.57 2.38c0.51 0.71 0 1.67 -0.86 1.67H8.59z'/><path d='M8.59 19.59V2.88'/><path d='M6.3 18.38c-1.42 0.31 -2.28 0.77 -2.28 1.21 0 0.86 2.28 1.52 4.57 1.52s4.57 -0.66 4.57 -1.52c0 -0.46 -0.86 -0.92 -2.28 -1.21'/></g>", "color": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.1 4.89h8.78c0.73 0 1.16 0.82 0.73 1.42L17.28 8.34l1.33 2.02c0.43 0.6 0 1.42 -0.73 1.42H9.1z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.1 18.45V4.25'/><path d='M7.16 17.42c-1.21 0.26 -1.94 0.65 -1.94 1.03 0 0.73 1.94 1.29 3.88 1.29s3.88 -0.56 3.88 -1.29c0 -0.39 -0.73 -0.78 -1.94 -1.03'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
