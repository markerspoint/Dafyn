<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 2.88A9.04 9.04 0 1 1 7.77 19.89L3.61 21.12L4.02 16.14A9.04 9.04 0 0 1 12.01 2.88z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.01 2.88A9.04 9.04 0 1 1 7.77 19.89L3.61 21.12L4.02 16.14A9.04 9.04 0 0 1 12.01 2.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 2.88A9.04 9.04 0 1 1 7.77 19.89L3.61 21.12L4.02 16.14A9.04 9.04 0 0 1 12.01 2.88z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
