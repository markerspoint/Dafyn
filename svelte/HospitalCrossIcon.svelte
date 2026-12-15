<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
