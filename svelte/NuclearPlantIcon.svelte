<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.49C5.99 16.26 5.99 11.79 4.74 8.31h6.96c-1.24 3.48 -1.24 7.95 1.24 12.18z'/><path d='M13.94 20.49c1.59 -2.73 1.59 -5.47 0.85 -7.95h4.87c-0.75 2.49 -0.75 5.22 0.85 7.95z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.74 5.58a1.99 1.99 0 0 1 3.48 -1.39 1.99 1.99 0 0 1 3.48 1.39' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
