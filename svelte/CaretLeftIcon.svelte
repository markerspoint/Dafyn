<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.45 16.32Q12.34 17.64 11.24 16.32L5.13 9.03Q4.02 7.71 5.74 7.71L18.95 7.71Q20.66 7.71 19.56 9.03Z' transform='rotate(90 12.34 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.45 16.32Q12.34 17.64 11.24 16.32L5.13 9.03Q4.02 7.71 5.74 7.71L18.95 7.71Q20.66 7.71 19.56 9.03Z' transform='rotate(90 12.34 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.45 16.32Q12.34 17.64 11.24 16.32L5.13 9.03Q4.02 7.71 5.74 7.71L18.95 7.71Q20.66 7.71 19.56 9.03Z' transform='rotate(90 12.34 12)'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.35 16.02Q12.32 17.25 11.29 16.02L5.6 9.23Q4.57 8 6.17 8L18.47 8Q20.07 8 19.04 9.23Z' transform='rotate(90 12.32 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
