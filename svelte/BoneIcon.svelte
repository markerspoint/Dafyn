<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 10.08H16.14A2.65 2.65 0 1 1 19.85 12 2.65 2.65 0 1 1 16.14 13.92H7.86A2.65 2.65 0 1 1 4.15 12 2.65 2.65 0 1 1 7.86 10.08z' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.86 10.08H16.14A2.65 2.65 0 1 1 19.85 12 2.65 2.65 0 1 1 16.14 13.92H7.86A2.65 2.65 0 1 1 4.15 12 2.65 2.65 0 1 1 7.86 10.08z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 10.08H16.14A2.65 2.65 0 1 1 19.85 12 2.65 2.65 0 1 1 16.14 13.92H7.86A2.65 2.65 0 1 1 4.15 12 2.65 2.65 0 1 1 7.86 10.08z' transform='rotate(-45 12 12)'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
