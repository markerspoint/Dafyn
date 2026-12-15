<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
