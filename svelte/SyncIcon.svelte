<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 12A8.05 8.05 0 0 1 18.87 7.81M20.05 12a8.05 8.05 0 0 1 -14.92 4.19'/><path d='M19.51 3.14v5.1h-5.1M4.49 20.86V15.76h5.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.51 3.14v5.1h-5.1z'/><path d='M4.49 20.86V15.76h5.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 12A8.05 8.05 0 0 1 18.87 7.81M20.05 12a8.05 8.05 0 0 1 -14.92 4.19'/><path d='M19.51 3.14v5.1h-5.1M4.49 20.86V15.76h5.1'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
