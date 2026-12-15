<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5V10.25c0-.6.27-1.17.73-1.55l3.7-3.1a1.7 1.7 0 0 1 2.14 0l3.7 3.1c.46.38.73.95.73 1.55v4.25'/><path d='M3 16.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0M3 20.25c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5V10.25c0-.6.27-1.17.73-1.55l3.7-3.1a1.7 1.7 0 0 1 2.14 0l3.7 3.1c.46.38.73.95.73 1.55v4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 16.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0M3 20.25c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 14.5V10.25c0-.6.27-1.17.73-1.55l3.7-3.1a1.7 1.7 0 0 1 2.14 0l3.7 3.1c.46.38.73.95.73 1.55v4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5V10.25c0-.6.27-1.17.73-1.55l3.7-3.1a1.7 1.7 0 0 1 2.14 0l3.7 3.1c.46.38.73.95.73 1.55v4.25'/><path d='M3 16.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0M3 20.25c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
