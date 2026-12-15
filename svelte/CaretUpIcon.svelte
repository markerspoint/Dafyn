<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.11 16.66Q12 17.98 10.89 16.66L4.79 9.37Q3.68 8.05 5.4 8.05L18.6 8.05Q20.32 8.05 19.21 9.37Z' transform='rotate(180 12 12.34)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.11 16.66Q12 17.98 10.89 16.66L4.79 9.37Q3.68 8.05 5.4 8.05L18.6 8.05Q20.32 8.05 19.21 9.37Z' transform='rotate(180 12 12.34)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.11 16.66Q12 17.98 10.89 16.66L4.79 9.37Q3.68 8.05 5.4 8.05L18.6 8.05Q20.32 8.05 19.21 9.37Z' transform='rotate(180 12 12.34)'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
