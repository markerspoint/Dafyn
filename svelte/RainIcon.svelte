<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.48 14.84H16.95A3.93 3.93 0 1 0 16.11 7.08A4.97 4.97 0 0 0 6.24 8.05A3.4 3.4 0 0 0 6.48 14.84z'/><path d='M7.79 17.98l-1.05 3.15M12.5 17.98l-1.05 3.15M17.22 17.98l-1.05 3.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 14.65H16.61A3.66 3.66 0 1 0 15.83 7.42A4.63 4.63 0 0 0 6.63 8.32A3.17 3.17 0 0 0 6.86 14.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.08 17.57l-0.98 2.93M12.47 17.57l-0.98 2.93M16.86 17.57l-0.98 2.93' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.48 14.84H16.95A3.93 3.93 0 1 0 16.11 7.08A4.97 4.97 0 0 0 6.24 8.05A3.4 3.4 0 0 0 6.48 14.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.48 14.84H16.95A3.93 3.93 0 1 0 16.11 7.08A4.97 4.97 0 0 0 6.24 8.05A3.4 3.4 0 0 0 6.48 14.84z'/><path d='M7.79 17.98l-1.05 3.15M12.5 17.98l-1.05 3.15M17.22 17.98l-1.05 3.15'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 14.65H16.61A3.66 3.66 0 1 0 15.83 7.42A4.63 4.63 0 0 0 6.63 8.32A3.17 3.17 0 0 0 6.86 14.65z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.08 17.57l-0.98 2.93M12.47 17.57l-0.98 2.93M16.86 17.57l-0.98 2.93' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
