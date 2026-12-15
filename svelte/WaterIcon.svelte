<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
