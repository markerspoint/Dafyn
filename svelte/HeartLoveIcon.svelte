<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.93C5.03 17.66 2.64 14.62 2.64 11.36A3.92 3.92 0 0 1 10.25 9.62A3.92 3.92 0 0 1 17.86 11.36C17.86 14.62 15.47 17.66 10.25 20.93z'/><path d='M18.75 6.97C16.95 5.85 16.12 4.8 16.12 3.67A1.35 1.35 0 0 1 18.75 3.08A1.35 1.35 0 0 1 21.38 3.67C21.38 4.8 20.55 5.85 18.75 6.97z' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.93C5.03 17.66 2.64 14.62 2.64 11.36A3.92 3.92 0 0 1 10.25 9.62A3.92 3.92 0 0 1 17.86 11.36C17.86 14.62 15.47 17.66 10.25 20.93z'/><path d='M18.75 6.97C16.95 5.85 16.12 4.8 16.12 3.67A1.35 1.35 0 0 1 18.75 3.08A1.35 1.35 0 0 1 21.38 3.67C21.38 4.8 20.55 5.85 18.75 6.97z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.25 20.93C5.03 17.66 2.64 14.62 2.64 11.36A3.92 3.92 0 0 1 10.25 9.62A3.92 3.92 0 0 1 17.86 11.36C17.86 14.62 15.47 17.66 10.25 20.93z'/><path d='M18.75 6.97C16.95 5.85 16.12 4.8 16.12 3.67A1.35 1.35 0 0 1 18.75 3.08A1.35 1.35 0 0 1 21.38 3.67C21.38 4.8 20.55 5.85 18.75 6.97z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.93C5.03 17.66 2.64 14.62 2.64 11.36A3.92 3.92 0 0 1 10.25 9.62A3.92 3.92 0 0 1 17.86 11.36C17.86 14.62 15.47 17.66 10.25 20.93z'/><path d='M18.75 6.97C16.95 5.85 16.12 4.8 16.12 3.67A1.35 1.35 0 0 1 18.75 3.08A1.35 1.35 0 0 1 21.38 3.67C21.38 4.8 20.55 5.85 18.75 6.97z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
