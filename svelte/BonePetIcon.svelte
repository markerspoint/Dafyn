<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 9.58h8.59a2.42 2.42 0 1 1 2.42 2.42A2.42 2.42 0 1 1 16.29 14.42H7.71A2.42 2.42 0 1 1 5.29 12 2.42 2.42 0 1 1 7.71 9.58z' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 9.75h8a2.25 2.25 0 1 1 2.25 2.25A2.25 2.25 0 1 1 16 14.25H8A2.25 2.25 0 1 1 5.75 12 2.25 2.25 0 1 1 8 9.75z' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.71 9.58h8.59a2.42 2.42 0 1 1 2.42 2.42A2.42 2.42 0 1 1 16.29 14.42H7.71A2.42 2.42 0 1 1 5.29 12 2.42 2.42 0 1 1 7.71 9.58z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 9.58h8.59a2.42 2.42 0 1 1 2.42 2.42A2.42 2.42 0 1 1 16.29 14.42H7.71A2.42 2.42 0 1 1 5.29 12 2.42 2.42 0 1 1 7.71 9.58z' transform='rotate(-45 12 12)'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 9.75h8a2.25 2.25 0 1 1 2.25 2.25A2.25 2.25 0 1 1 16 14.25H8A2.25 2.25 0 1 1 5.75 12 2.25 2.25 0 1 1 8 9.75z' transform='rotate(-45 12 12)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 9.75h8a2.25 2.25 0 1 1 2.25 2.25A2.25 2.25 0 1 1 16 14.25H8A2.25 2.25 0 1 1 5.75 12 2.25 2.25 0 1 1 8 9.75z' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
