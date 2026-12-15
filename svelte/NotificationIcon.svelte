<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.84 11.01a6.16 6.16 0 0 1 12.33 0v4.44l1.48 1.98a0.99 0.99 0 0 1 -0.79 1.58H5.14a0.99 0.99 0 0 1 -0.79 -1.58l1.48 -1.98z'/><path d='M10.27 21.12h3.46M12 2.88v1.98'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H5.61a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 20.5h3.22M12 3.5v1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.84 11.01a6.16 6.16 0 0 1 12.33 0v4.44l1.48 1.98a0.99 0.99 0 0 1 -0.79 1.58H5.14a0.99 0.99 0 0 1 -0.79 -1.58l1.48 -1.98z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.84 11.01a6.16 6.16 0 0 1 12.33 0v4.44l1.48 1.98a0.99 0.99 0 0 1 -0.79 1.58H5.14a0.99 0.99 0 0 1 -0.79 -1.58l1.48 -1.98z'/><path d='M10.27 21.12h3.46M12 2.88v1.98'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H5.61a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 20.5h3.22M12 3.5v1.84'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 11.08a5.74 5.74 0 0 1 11.49 0v4.14l1.38 1.84a0.92 0.92 0 0 1 -0.74 1.47H5.61a0.92 0.92 0 0 1 -0.74 -1.47l1.38 -1.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 20.5h3.22M12 3.5v1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
