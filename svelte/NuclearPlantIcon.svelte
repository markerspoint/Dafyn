<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 21.11C5.55 16.57 5.55 11.77 4.21 8.04h7.47c-1.33 3.74 -1.33 8.53 1.33 13.08z'/><path d='M14.08 21.11c1.71 -2.93 1.71 -5.87 0.91 -8.53h5.23c-0.81 2.67 -0.81 5.6 0.91 8.53z'/><path d='M4.21 5.11a2.14 2.14 0 0 1 3.74 -1.49 2.14 2.14 0 0 1 3.74 1.49'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 21.11C5.55 16.57 5.55 11.77 4.21 8.04h7.47c-1.33 3.74 -1.33 8.53 1.33 13.08z'/><path d='M14.08 21.11c1.71 -2.93 1.71 -5.87 0.91 -8.53h5.23c-0.81 2.67 -0.81 5.6 0.91 8.53z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 21.11C5.55 16.57 5.55 11.77 4.21 8.04h7.47c-1.33 3.74 -1.33 8.53 1.33 13.08z'/><path d='M14.08 21.11c1.71 -2.93 1.71 -5.87 0.91 -8.53h5.23c-0.81 2.67 -0.81 5.6 0.91 8.53z'/><path d='M4.21 5.11a2.14 2.14 0 0 1 3.74 -1.49 2.14 2.14 0 0 1 3.74 1.49'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
