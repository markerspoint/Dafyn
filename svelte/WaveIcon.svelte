<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.56V18.14c2.83 0 4.25 -2.36 5.19 -5.67C9.88 7.75 12.47 4.45 16.25 4.45c2.6 0 4.25 1.65 4.25 3.78 0 1.65 -1.18 2.83 -2.83 2.83-1.18 0 -2.12 -0.71 -2.36 -1.65-1.89 0.94 -2.83 3.54 -2.83 5.9 0 2.36 1.65 4.25 4.25 4.25z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.56V18.14c2.83 0 4.25 -2.36 5.19 -5.67C9.88 7.75 12.47 4.45 16.25 4.45c2.6 0 4.25 1.65 4.25 3.78 0 1.65 -1.18 2.83 -2.83 2.83-1.18 0 -2.12 -0.71 -2.36 -1.65-1.89 0.94 -2.83 3.54 -2.83 5.9 0 2.36 1.65 4.25 4.25 4.25z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 19.56V18.14c2.83 0 4.25 -2.36 5.19 -5.67C9.88 7.75 12.47 4.45 16.25 4.45c2.6 0 4.25 1.65 4.25 3.78 0 1.65 -1.18 2.83 -2.83 2.83-1.18 0 -2.12 -0.71 -2.36 -1.65-1.89 0.94 -2.83 3.54 -2.83 5.9 0 2.36 1.65 4.25 4.25 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.56V18.14c2.83 0 4.25 -2.36 5.19 -5.67C9.88 7.75 12.47 4.45 16.25 4.45c2.6 0 4.25 1.65 4.25 3.78 0 1.65 -1.18 2.83 -2.83 2.83-1.18 0 -2.12 -0.71 -2.36 -1.65-1.89 0.94 -2.83 3.54 -2.83 5.9 0 2.36 1.65 4.25 4.25 4.25z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.56V18.14c2.83 0 4.25 -2.36 5.19 -5.67C9.88 7.75 12.47 4.45 16.25 4.45c2.6 0 4.25 1.65 4.25 3.78 0 1.65 -1.18 2.83 -2.83 2.83-1.18 0 -2.12 -0.71 -2.36 -1.65-1.89 0.94 -2.83 3.54 -2.83 5.9 0 2.36 1.65 4.25 4.25 4.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
