<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 20.86h18.25c-1.4 -2.95 -4.94 -4.83 -9.12 -4.83s-7.73 1.88 -9.12 4.83z'/><path d='M12 16.03c0 -3.65 -0.7 -6.76 -2.25 -9.39M9.75 6.63c-1.99 -1.72 -4.72 -1.72 -6.44 0.11M9.75 6.63c0.38 -2.15 2.63 -3.49 4.94 -2.95M9.75 6.63c2.42 -0.54 4.78 0.7 5.74 3.06'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 20.86h18.25c-1.4 -2.95 -4.94 -4.83 -9.12 -4.83s-7.73 1.88 -9.12 4.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 20.86h18.25c-1.4 -2.95 -4.94 -4.83 -9.12 -4.83s-7.73 1.88 -9.12 4.83z'/><path d='M12 16.03c0 -3.65 -0.7 -6.76 -2.25 -9.39M9.75 6.63c-1.99 -1.72 -4.72 -1.72 -6.44 0.11M9.75 6.63c0.38 -2.15 2.63 -3.49 4.94 -2.95M9.75 6.63c2.42 -0.54 4.78 0.7 5.74 3.06'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
