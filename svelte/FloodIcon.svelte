<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 13.19V9.18c0 -0.57 0.25 -1.1 0.69 -1.46l3.49 -2.93a1.61 1.61 0 0 1 2.02 0l3.49 2.93c0.43 0.36 0.69 0.9 0.69 1.46v4.01'/><path d='M3.5 15.08c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0M3.5 18.62c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 13.19V9.18c0 -0.57 0.25 -1.1 0.69 -1.46l3.49 -2.93a1.61 1.61 0 0 1 2.02 0l3.49 2.93c0.43 0.36 0.69 0.9 0.69 1.46v4.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.08c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0M3.5 18.62c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.81 13.19V9.18c0 -0.57 0.25 -1.1 0.69 -1.46l3.49 -2.93a1.61 1.61 0 0 1 2.02 0l3.49 2.93c0.43 0.36 0.69 0.9 0.69 1.46v4.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 13.19V9.18c0 -0.57 0.25 -1.1 0.69 -1.46l3.49 -2.93a1.61 1.61 0 0 1 2.02 0l3.49 2.93c0.43 0.36 0.69 0.9 0.69 1.46v4.01'/><path d='M3.5 15.08c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0M3.5 18.62c1.42 -1.26 2.83 -1.26 4.25 0s2.83 1.26 4.25 0 2.83 -1.26 4.25 0 2.83 1.26 4.25 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
