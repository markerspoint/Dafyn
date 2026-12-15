<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.15 3.4 21.12 6.31l-3.97 2.91z'/><path d='M2.88 3.67H6.31L7.9 6.31 6.31 8.96H2.88L4.46 6.31z'/><path d='M7.63 6.31h9.52M12.13 6.31v14.28M8.95 20.6h6.34'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.8 3.99 20.5 6.7l-3.7 2.71z'/><path d='M3.5 4.24H6.7L8.18 6.7 6.7 9.17H3.5L4.98 6.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 6.7h8.87M12.12 6.7v13.3M9.16 20.01h5.91' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.15 3.4 21.12 6.31l-3.97 2.91z'/><path d='M2.88 3.67H6.31L7.9 6.31 6.31 8.96H2.88L4.46 6.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.15 3.4 21.12 6.31l-3.97 2.91z'/><path d='M2.88 3.67H6.31L7.9 6.31 6.31 8.96H2.88L4.46 6.31z'/><path d='M7.63 6.31h9.52M12.13 6.31v14.28M8.95 20.6h6.34'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.8 3.99 20.5 6.7l-3.7 2.71z'/><path d='M3.5 4.24H6.7L8.18 6.7 6.7 9.17H3.5L4.98 6.7z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 6.7h8.87M12.12 6.7v13.3M9.16 20.01h5.91' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.8 3.99 20.5 6.7l-3.7 2.71z'/><path d='M3.5 4.24H6.7L8.18 6.7 6.7 9.17H3.5L4.98 6.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.93 6.7h8.87M12.12 6.7v13.3M9.16 20.01h5.91' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
