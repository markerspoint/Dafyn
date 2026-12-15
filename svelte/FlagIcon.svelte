<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.2 3.94c2.71 -1.66 5.21 -1.15 7.82 0s5.1 1.66 7.82 0v9.9c-2.71 1.66 -5.21 1.15 -7.82 0s-5.1 -1.66 -7.82 0z'/><path d='M4.2 3.94V21.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49V20.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.2 3.94c2.71 -1.66 5.21 -1.15 7.82 0s5.1 1.66 7.82 0v9.9c-2.71 1.66 -5.21 1.15 -7.82 0s-5.1 -1.66 -7.82 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.2 3.94c2.71 -1.66 5.21 -1.15 7.82 0s5.1 1.66 7.82 0v9.9c-2.71 1.66 -5.21 1.15 -7.82 0s-5.1 -1.66 -7.82 0z'/><path d='M4.2 3.94V21.12'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49V20.5' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49V20.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
