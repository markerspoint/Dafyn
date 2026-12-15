<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 5.25h9a5.5 5.5 0 0 1 5.5 5.5V14.5h-5v-3.75a.5.5 0 0 0-.5-.5H3z'/><path d='M15 17.5c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 5.25h9a5.5 5.5 0 0 1 5.5 5.5V14.5h-5v-3.75a.5.5 0 0 0-.5-.5H3z'/><path d='M15 17.5c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 5.25h9a5.5 5.5 0 0 1 5.5 5.5V14.5h-5v-3.75a.5.5 0 0 0-.5-.5H3z'/><path d='M15 17.5c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 5.25h9a5.5 5.5 0 0 1 5.5 5.5V14.5h-5v-3.75a.5.5 0 0 0-.5-.5H3z'/><path d='M15 17.5c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
