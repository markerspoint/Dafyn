<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.65 2.88h2.77a4.43 4.43 0 0 1 4.43 4.43v9.4a4.43 4.43 0 0 1 -4.43 4.43h-2.77'/><path d='M7.57 7.86 11.72 12l-4.14 4.14M11.45 12H3.15'/></g>", "solid": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.4 4.25h2.35a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76h-2.35z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.24 8.48 11.76 12l-3.52 3.52M11.53 12H4.48'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.65 2.88h2.77a4.43 4.43 0 0 1 4.43 4.43v9.4a4.43 4.43 0 0 1 -4.43 4.43h-2.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.65 2.88h2.77a4.43 4.43 0 0 1 4.43 4.43v9.4a4.43 4.43 0 0 1 -4.43 4.43h-2.77'/><path d='M7.57 7.86 11.72 12l-4.14 4.14M11.45 12H3.15'/></g>", "color": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.4 4.25h2.35a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76h-2.35z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.24 8.48 11.76 12l-3.52 3.52M11.53 12H4.48'/></g></g>", "tonal": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.4 4.25h2.35a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76h-2.35z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.24 8.48 11.76 12l-3.52 3.52M11.53 12H4.48'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
