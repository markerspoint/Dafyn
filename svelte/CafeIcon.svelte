<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 9.82h11.62v5.09a4.84 4.84 0 0 1 -4.84 4.84h-1.94a4.84 4.84 0 0 1 -4.84 -4.84z'/><path d='M15.99 11.27h0.97a2.66 2.66 0 0 1 0 5.33h-1.45'/><path d='M8.25 4.25c-0.73 0.73 -0.73 1.7 0 2.42M12.12 4.25c-0.73 0.73 -0.73 1.7 0 2.42'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 9.82h11.62v5.09a4.84 4.84 0 0 1 -4.84 4.84h-1.94a4.84 4.84 0 0 1 -4.84 -4.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.99 11.27h0.97a2.66 2.66 0 0 1 0 5.33h-1.45'/><path d='M8.25 4.25c-0.73 0.73 -0.73 1.7 0 2.42M12.12 4.25c-0.73 0.73 -0.73 1.7 0 2.42'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.37 9.82h11.62v5.09a4.84 4.84 0 0 1 -4.84 4.84h-1.94a4.84 4.84 0 0 1 -4.84 -4.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 9.82h11.62v5.09a4.84 4.84 0 0 1 -4.84 4.84h-1.94a4.84 4.84 0 0 1 -4.84 -4.84z'/><path d='M15.99 11.27h0.97a2.66 2.66 0 0 1 0 5.33h-1.45'/><path d='M8.25 4.25c-0.73 0.73 -0.73 1.7 0 2.42M12.12 4.25c-0.73 0.73 -0.73 1.7 0 2.42'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 9.82h11.62v5.09a4.84 4.84 0 0 1 -4.84 4.84h-1.94a4.84 4.84 0 0 1 -4.84 -4.84z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.99 11.27h0.97a2.66 2.66 0 0 1 0 5.33h-1.45'/><path d='M8.25 4.25c-0.73 0.73 -0.73 1.7 0 2.42M12.12 4.25c-0.73 0.73 -0.73 1.7 0 2.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
