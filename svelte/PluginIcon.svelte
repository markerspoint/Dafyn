<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.23 8.62a1.57 1.57 0 0 1 1.57 -1.57h10.42A1.57 1.57 0 0 1 18.77 8.62v2.08a6.77 6.77 0 0 1 -13.56 0z'/><path d='M8.88 2.88v4.18M15.12 2.88v4.18M12 17.47v3.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.23 8.62a1.57 1.57 0 0 1 1.57 -1.57h10.42A1.57 1.57 0 0 1 18.77 8.62v2.08a6.77 6.77 0 0 1 -13.56 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.23 8.62a1.57 1.57 0 0 1 1.57 -1.57h10.42A1.57 1.57 0 0 1 18.77 8.62v2.08a6.77 6.77 0 0 1 -13.56 0z'/><path d='M8.88 2.88v4.18M15.12 2.88v4.18M12 17.47v3.65'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
