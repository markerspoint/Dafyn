<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.14 3.48H9.71a0.94 0.94 0 0 0 -0.88 0.62l-2.92 8.37a0.94 0.94 0 0 0 0.88 1.26H10.28l-2.17 6.77c-0.16 0.49 0.47 0.85 0.81 0.45l9.03 -10.63a0.75 0.75 0 0 0 -0.57 -1.26H13.76l1.26 -5.27a0.75 0.75 0 0 0 -0.73 -0.93z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.99 4.06H9.87a0.88 0.88 0 0 0 -0.82 0.58l-2.72 7.8a0.88 0.88 0 0 0 0.82 1.17H10.4l-2.02 6.31c-0.15 0.46 0.44 0.79 0.75 0.42l8.41 -9.9a0.7 0.7 0 0 0 -0.53 -1.17H13.64l1.17 -4.91a0.7 0.7 0 0 0 -0.68 -0.87z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.14 3.48H9.71a0.94 0.94 0 0 0 -0.88 0.62l-2.92 8.37a0.94 0.94 0 0 0 0.88 1.26H10.28l-2.17 6.77c-0.16 0.49 0.47 0.85 0.81 0.45l9.03 -10.63a0.75 0.75 0 0 0 -0.57 -1.26H13.76l1.26 -5.27a0.75 0.75 0 0 0 -0.73 -0.93z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.14 3.48H9.71a0.94 0.94 0 0 0 -0.88 0.62l-2.92 8.37a0.94 0.94 0 0 0 0.88 1.26H10.28l-2.17 6.77c-0.16 0.49 0.47 0.85 0.81 0.45l9.03 -10.63a0.75 0.75 0 0 0 -0.57 -1.26H13.76l1.26 -5.27a0.75 0.75 0 0 0 -0.73 -0.93z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.99 4.06H9.87a0.88 0.88 0 0 0 -0.82 0.58l-2.72 7.8a0.88 0.88 0 0 0 0.82 1.17H10.4l-2.02 6.31c-0.15 0.46 0.44 0.79 0.75 0.42l8.41 -9.9a0.7 0.7 0 0 0 -0.53 -1.17H13.64l1.17 -4.91a0.7 0.7 0 0 0 -0.68 -0.87z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.99 4.06H9.87a0.88 0.88 0 0 0 -0.82 0.58l-2.72 7.8a0.88 0.88 0 0 0 0.82 1.17H10.4l-2.02 6.31c-0.15 0.46 0.44 0.79 0.75 0.42l8.41 -9.9a0.7 0.7 0 0 0 -0.53 -1.17H13.64l1.17 -4.91a0.7 0.7 0 0 0 -0.68 -0.87z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
