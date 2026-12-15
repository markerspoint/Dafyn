<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
