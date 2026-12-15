<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 9.32H6.9a2.95 2.95 0 1 1 2.42 -2.42v10.2a2.95 2.95 0 1 1 -2.42 -2.42h10.2a2.95 2.95 0 1 1 -2.42 2.42v-10.2a2.95 2.95 0 1 1 2.42 2.42z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5H7.25a2.75 2.75 0 1 1 2.25-2.25v9.5a2.75 2.75 0 1 1-2.25-2.25h9.5a2.75 2.75 0 1 1-2.25 2.25v-9.5a2.75 2.75 0 1 1 2.25 2.25z' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.32 9.32H6.9a2.95 2.95 0 1 1 2.42 -2.42v10.2a2.95 2.95 0 1 1 -2.42 -2.42h10.2a2.95 2.95 0 1 1 -2.42 2.42v-10.2a2.95 2.95 0 1 1 2.42 2.42z' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 9.32H6.9a2.95 2.95 0 1 1 2.42 -2.42v10.2a2.95 2.95 0 1 1 -2.42 -2.42h10.2a2.95 2.95 0 1 1 -2.42 2.42v-10.2a2.95 2.95 0 1 1 2.42 2.42z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5H7.25a2.75 2.75 0 1 1 2.25-2.25v9.5a2.75 2.75 0 1 1-2.25-2.25h9.5a2.75 2.75 0 1 1-2.25 2.25v-9.5a2.75 2.75 0 1 1 2.25 2.25z' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5H7.25a2.75 2.75 0 1 1 2.25-2.25v9.5a2.75 2.75 0 1 1-2.25-2.25h9.5a2.75 2.75 0 1 1-2.25 2.25v-9.5a2.75 2.75 0 1 1 2.25 2.25z' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
