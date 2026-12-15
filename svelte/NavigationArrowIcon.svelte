<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.46 3.38c0.99 -0.42 1.98 0.57 1.56 1.56l-6.39 15.05c-0.42 0.99 -1.81 0.93 -2.13 -0.11l-1.81 -5.97a1.56 1.56 0 0 0 -1.04 -1.04l-5.97 -1.81c-1.04 -0.31 -1.09 -1.72 -0.11 -2.13z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.95 3.97c0.92 -0.39 1.84 0.53 1.45 1.45l-5.95 14.02c-0.39 0.92 -1.69 0.87 -1.98 -0.1l-1.69 -5.56a1.45 1.45 0 0 0 -0.97 -0.97l-5.56 -1.69c-0.97 -0.29 -1.02 -1.6 -0.1 -1.98z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.46 3.38c0.99 -0.42 1.98 0.57 1.56 1.56l-6.39 15.05c-0.42 0.99 -1.81 0.93 -2.13 -0.11l-1.81 -5.97a1.56 1.56 0 0 0 -1.04 -1.04l-5.97 -1.81c-1.04 -0.31 -1.09 -1.72 -0.11 -2.13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.46 3.38c0.99 -0.42 1.98 0.57 1.56 1.56l-6.39 15.05c-0.42 0.99 -1.81 0.93 -2.13 -0.11l-1.81 -5.97a1.56 1.56 0 0 0 -1.04 -1.04l-5.97 -1.81c-1.04 -0.31 -1.09 -1.72 -0.11 -2.13z'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.95 3.97c0.92 -0.39 1.84 0.53 1.45 1.45l-5.95 14.02c-0.39 0.92 -1.69 0.87 -1.98 -0.1l-1.69 -5.56a1.45 1.45 0 0 0 -0.97 -0.97l-5.56 -1.69c-0.97 -0.29 -1.02 -1.6 -0.1 -1.98z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.95 3.97c0.92 -0.39 1.84 0.53 1.45 1.45l-5.95 14.02c-0.39 0.92 -1.69 0.87 -1.98 -0.1l-1.69 -5.56a1.45 1.45 0 0 0 -0.97 -0.97l-5.56 -1.69c-0.97 -0.29 -1.02 -1.6 -0.1 -1.98z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
