<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5c-1.32 -1.08 -4.08 -1.38 -5.70 0.42 -1.98 2.22 -1.14 6.18 1.20 7.92 1.20 0.90 2.70 0.96 4.50 0.12 1.80 0.84 3.30 0.78 4.50 -0.12 2.34 -1.74 3.18 -5.70 1.20 -7.92 -1.62 -1.80 -4.38 -1.50 -5.70 -0.42z'/><path d='M12 6.5c0-1.5.75-2.75 2-3.75'/><path d='M12 16.75v4.25M9.75 18.75 12 21l2.25-2.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5c-1.32 -1.08 -4.08 -1.38 -5.70 0.42 -1.98 2.22 -1.14 6.18 1.20 7.92 1.20 0.90 2.70 0.96 4.50 0.12 1.80 0.84 3.30 0.78 4.50 -0.12 2.34 -1.74 3.18 -5.70 1.20 -7.92 -1.62 -1.80 -4.38 -1.50 -5.70 -0.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5c0-1.5.75-2.75 2-3.75'/><path d='M12 16.75v4.25M9.75 18.75 12 21l2.25-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.5c-1.32 -1.08 -4.08 -1.38 -5.70 0.42 -1.98 2.22 -1.14 6.18 1.20 7.92 1.20 0.90 2.70 0.96 4.50 0.12 1.80 0.84 3.30 0.78 4.50 -0.12 2.34 -1.74 3.18 -5.70 1.20 -7.92 -1.62 -1.80 -4.38 -1.50 -5.70 -0.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.5c-1.32 -1.08 -4.08 -1.38 -5.70 0.42 -1.98 2.22 -1.14 6.18 1.20 7.92 1.20 0.90 2.70 0.96 4.50 0.12 1.80 0.84 3.30 0.78 4.50 -0.12 2.34 -1.74 3.18 -5.70 1.20 -7.92 -1.62 -1.80 -4.38 -1.50 -5.70 -0.42z'/><path d='M12 6.5c0-1.5.75-2.75 2-3.75'/><path d='M12 16.75v4.25M9.75 18.75 12 21l2.25-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
