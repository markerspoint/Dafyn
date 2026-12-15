<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41'/><path d='M15.4 8.48 18.93 12l-3.52 3.52M18.69 12H10.47'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.31 3H8.32a4.37 4.37 0 0 0 -4.37 4.37v9.27a4.37 4.37 0 0 0 4.37 4.37H11.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.95 7.91 20.05 12l-4.09 4.09M19.77 12H10.22' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41'/><path d='M15.4 8.48 18.93 12l-3.52 3.52M18.69 12H10.47'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.31 3H8.32a4.37 4.37 0 0 0 -4.37 4.37v9.27a4.37 4.37 0 0 0 4.37 4.37H11.31z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.95 7.91 20.05 12l-4.09 4.09M19.77 12H10.22' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
