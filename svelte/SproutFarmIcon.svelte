<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.72c0 -2.95 3.76 -4.83 8.59 -4.83s8.59 1.88 8.59 4.83z'/><path d='M12 12.13c0 -4.03 -2.68 -6.71 -7.25 -6.71 0 4.03 2.68 6.71 7.25 6.71z'/><path d='M12 9.71c0 -3.76 2.42 -6.44 6.98 -6.44 0 3.76 -2.42 6.44 -6.98 6.44z'/><path d='M12 15.89V8.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20.12c0 -2.75 3.5 -4.5 8 -4.5s8 1.75 8 4.5z'/><path d='M12 12.12c0 -3.75 -2.5 -6.25 -6.75 -6.25 0 3.75 2.5 6.25 6.75 6.25z'/><path d='M12 9.87c0 -3.5 2.25 -6 6.5 -6 0 3.5 -2.25 6 -6.5 6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.62V9.12' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.41 20.72c0 -2.95 3.76 -4.83 8.59 -4.83s8.59 1.88 8.59 4.83z'/><path d='M12 12.13c0 -4.03 -2.68 -6.71 -7.25 -6.71 0 4.03 2.68 6.71 7.25 6.71z'/><path d='M12 9.71c0 -3.76 2.42 -6.44 6.98 -6.44 0 3.76 -2.42 6.44 -6.98 6.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.72c0 -2.95 3.76 -4.83 8.59 -4.83s8.59 1.88 8.59 4.83z'/><path d='M12 12.13c0 -4.03 -2.68 -6.71 -7.25 -6.71 0 4.03 2.68 6.71 7.25 6.71z'/><path d='M12 9.71c0 -3.76 2.42 -6.44 6.98 -6.44 0 3.76 -2.42 6.44 -6.98 6.44z'/><path d='M12 15.89V8.91'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20.12c0 -2.75 3.5 -4.5 8 -4.5s8 1.75 8 4.5z'/><path d='M12 12.12c0 -3.75 -2.5 -6.25 -6.75 -6.25 0 3.75 2.5 6.25 6.75 6.25z'/><path d='M12 9.87c0 -3.5 2.25 -6 6.5 -6 0 3.5 -2.25 6 -6.5 6z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.62V9.12' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
