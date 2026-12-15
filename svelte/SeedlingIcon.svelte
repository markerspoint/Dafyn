<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/><path d='M12 20.5V10.3M5.69 20.5h12.63'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5V10.3M5.69 20.5h12.63' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/><path d='M12 20.5V10.3M5.69 20.5h12.63'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5V10.3M5.69 20.5h12.63' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
