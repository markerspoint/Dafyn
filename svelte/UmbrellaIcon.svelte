<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47a8.5 8.5 0 0 1 17 0c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42z'/><path d='M12 11.06v6.85a2.12 2.12 0 0 1 -4.25 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47a8.5 8.5 0 0 1 17 0c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.47v5.43a2.12 2.12 0 0 1 -4.25 0' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.47a8.5 8.5 0 0 1 17 0c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47a8.5 8.5 0 0 1 17 0c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42z'/><path d='M12 11.06v6.85a2.12 2.12 0 0 1 -4.25 0'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47a8.5 8.5 0 0 1 17 0c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42c-0.94 -0.94 -1.89 -1.42 -2.83 -1.42s-1.89 0.47 -2.83 1.42z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.47v5.43a2.12 2.12 0 0 1 -4.25 0' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
