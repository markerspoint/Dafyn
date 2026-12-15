<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 11.4h16.76a8.38 8.38 0 0 1 -4.79 7.57v0.57a0.96 0.96 0 0 1 -0.96 0.96h-5.27a0.96 0.96 0 0 1 -0.96 -0.96v-0.57a8.38 8.38 0 0 1 -4.79 -7.57z'/><path d='M9.61 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15M14.39 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 11.4h16.76a8.38 8.38 0 0 1 -4.79 7.57v0.57a0.96 0.96 0 0 1 -0.96 0.96h-5.27a0.96 0.96 0 0 1 -0.96 -0.96v-0.57a8.38 8.38 0 0 1 -4.79 -7.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15M14.39 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.62 11.4h16.76a8.38 8.38 0 0 1 -4.79 7.57v0.57a0.96 0.96 0 0 1 -0.96 0.96h-5.27a0.96 0.96 0 0 1 -0.96 -0.96v-0.57a8.38 8.38 0 0 1 -4.79 -7.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 11.4h16.76a8.38 8.38 0 0 1 -4.79 7.57v0.57a0.96 0.96 0 0 1 -0.96 0.96h-5.27a0.96 0.96 0 0 1 -0.96 -0.96v-0.57a8.38 8.38 0 0 1 -4.79 -7.57z'/><path d='M9.61 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15M14.39 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 11.4h16.76a8.38 8.38 0 0 1 -4.79 7.57v0.57a0.96 0.96 0 0 1 -0.96 0.96h-5.27a0.96 0.96 0 0 1 -0.96 -0.96v-0.57a8.38 8.38 0 0 1 -4.79 -7.57z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.61 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15M14.39 3.5c-0.72 0.72 -0.72 1.44 0 2.15s0.72 1.44 0 2.15' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
