<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.62 -2.23 -3.24 -3.8 -5.32 -3.8a3.8 3.8 0 0 0 0 7.6c2.08 0 3.7 -1.57 5.32 -3.8s3.24 -3.8 5.32 -3.8a3.8 3.8 0 0 1 0 7.6c-2.08 0 -3.7 -1.57 -5.32 -3.8z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.51 -2.08 -3.02 -3.54 -4.96 -3.54a3.54 3.54 0 0 0 0 7.08c1.94 0 3.45 -1.46 4.96 -3.54s3.02 -3.54 4.96 -3.54a3.54 3.54 0 0 1 0 7.08c-1.94 0 -3.45 -1.46 -4.96 -3.54z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 12c-1.62 -2.23 -3.24 -3.8 -5.32 -3.8a3.8 3.8 0 0 0 0 7.6c2.08 0 3.7 -1.57 5.32 -3.8s3.24 -3.8 5.32 -3.8a3.8 3.8 0 0 1 0 7.6c-2.08 0 -3.7 -1.57 -5.32 -3.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.62 -2.23 -3.24 -3.8 -5.32 -3.8a3.8 3.8 0 0 0 0 7.6c2.08 0 3.7 -1.57 5.32 -3.8s3.24 -3.8 5.32 -3.8a3.8 3.8 0 0 1 0 7.6c-2.08 0 -3.7 -1.57 -5.32 -3.8z'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.51 -2.08 -3.02 -3.54 -4.96 -3.54a3.54 3.54 0 0 0 0 7.08c1.94 0 3.45 -1.46 4.96 -3.54s3.02 -3.54 4.96 -3.54a3.54 3.54 0 0 1 0 7.08c-1.94 0 -3.45 -1.46 -4.96 -3.54z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.51 -2.08 -3.02 -3.54 -4.96 -3.54a3.54 3.54 0 0 0 0 7.08c1.94 0 3.45 -1.46 4.96 -3.54s3.02 -3.54 4.96 -3.54a3.54 3.54 0 0 1 0 7.08c-1.94 0 -3.45 -1.46 -4.96 -3.54z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
