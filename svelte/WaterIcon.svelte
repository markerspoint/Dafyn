<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c-1.81 2.17 -5.07 5.43 -5.07 8.5a5.07 5.07 0 0 0 10.13 0c0 -3.08 -3.25 -6.33 -5.07 -8.5z'/><path d='M2.88 20.1c1.52 -1.35 3.04 -1.35 4.56 0s3.04 1.35 4.56 0 3.04 -1.35 4.56 0 3.04 1.35 4.56 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.88c-1.81 2.17 -5.07 5.43 -5.07 8.5a5.07 5.07 0 0 0 10.13 0c0 -3.08 -3.25 -6.33 -5.07 -8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c-1.81 2.17 -5.07 5.43 -5.07 8.5a5.07 5.07 0 0 0 10.13 0c0 -3.08 -3.25 -6.33 -5.07 -8.5z'/><path d='M2.88 20.1c1.52 -1.35 3.04 -1.35 4.56 0s3.04 1.35 4.56 0 3.04 -1.35 4.56 0 3.04 1.35 4.56 0'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c-1.69 2.02 -4.72 5.06 -4.72 7.92a4.72 4.72 0 0 0 9.44 0c0 -2.87 -3.03 -5.9 -4.72 -7.92z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.55c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
