<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V19c3 0 4.5-2.5 5.5-6C9.75 8 12.5 4.5 16.5 4.5c2.75 0 4.5 1.75 4.5 4 0 1.75-1.25 3-3 3-1.25 0-2.25-.75-2.5-1.75-2 1-3 3.75-3 6.25 0 2.5 1.75 4.5 4.5 4.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V19c3 0 4.5-2.5 5.5-6C9.75 8 12.5 4.5 16.5 4.5c2.75 0 4.5 1.75 4.5 4 0 1.75-1.25 3-3 3-1.25 0-2.25-.75-2.5-1.75-2 1-3 3.75-3 6.25 0 2.5 1.75 4.5 4.5 4.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 20.5V19c3 0 4.5-2.5 5.5-6C9.75 8 12.5 4.5 16.5 4.5c2.75 0 4.5 1.75 4.5 4 0 1.75-1.25 3-3 3-1.25 0-2.25-.75-2.5-1.75-2 1-3 3.75-3 6.25 0 2.5 1.75 4.5 4.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V19c3 0 4.5-2.5 5.5-6C9.75 8 12.5 4.5 16.5 4.5c2.75 0 4.5 1.75 4.5 4 0 1.75-1.25 3-3 3-1.25 0-2.25-.75-2.5-1.75-2 1-3 3.75-3 6.25 0 2.5 1.75 4.5 4.5 4.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
