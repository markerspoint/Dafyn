<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
