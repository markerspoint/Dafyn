<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5a9 9 0 0 1 18 0c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5z'/><path d='M12 11v7.25a2.25 2.25 0 0 1-4.5 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5a9 9 0 0 1 18 0c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5v5.75a2.25 2.25 0 0 1-4.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 12.5a9 9 0 0 1 18 0c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5a9 9 0 0 1 18 0c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5c-1-1-2-1.5-3-1.5s-2 .5-3 1.5z'/><path d='M12 11v7.25a2.25 2.25 0 0 1-4.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
