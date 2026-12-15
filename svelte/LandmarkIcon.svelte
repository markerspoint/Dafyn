<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 8.92h15.79c0.83 0 1.14 -1.09 0.42 -1.5l-7.48 -4.32a1.66 1.66 0 0 0 -1.66 0L3.69 7.41c-0.73 0.42 -0.42 1.5 0.42 1.5z'/><rect x='3.17' y='18.53' width='17.66' height='2.6' rx='1.3'/><path d='M6.55 11.77v4.68M10.19 11.77v4.68M13.81 11.77v4.68M17.45 11.77v4.68'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.1 8.92h15.79c0.83 0 1.14 -1.09 0.42 -1.5l-7.48 -4.32a1.66 1.66 0 0 0 -1.66 0L3.69 7.41c-0.73 0.42 -0.42 1.5 0.42 1.5z'/><rect x='3.17' y='18.53' width='17.66' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 8.92h15.79c0.83 0 1.14 -1.09 0.42 -1.5l-7.48 -4.32a1.66 1.66 0 0 0 -1.66 0L3.69 7.41c-0.73 0.42 -0.42 1.5 0.42 1.5z'/><rect x='3.17' y='18.53' width='17.66' height='2.6' rx='1.3'/><path d='M6.55 11.77v4.68M10.19 11.77v4.68M13.81 11.77v4.68M17.45 11.77v4.68'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.13h14.71c0.77 0 1.06 -1.02 0.39 -1.4l-6.97 -4.02a1.55 1.55 0 0 0 -1.55 0L4.26 7.72c-0.68 0.39 -0.39 1.4 0.39 1.4z'/><rect x='3.77' y='18.08' width='16.45' height='2.42' rx='1.21'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.92 11.79v4.36M10.31 11.79v4.36M13.69 11.79v4.36M17.08 11.79v4.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
