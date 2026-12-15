<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 3.25h11.15V8.83a5.57 5.57 0 0 1 -11.15 0z'/><rect x='7.44' y='17.44' width='9.12' height='3.3' rx='1.52'/><path d='M6.43 5.03H4.9a2.03 2.03 0 0 0 -2.03 2.03v0.5a3.55 3.55 0 0 0 3.8 3.55M17.57 5.03H19.1a2.03 2.03 0 0 1 2.03 2.03v0.5a3.55 3.55 0 0 1 -3.8 3.55M12 14.4V17.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.43 3.25h11.15V8.83a5.57 5.57 0 0 1 -11.15 0z'/><rect x='7.44' y='17.44' width='9.12' height='3.3' rx='1.52'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 3.25h11.15V8.83a5.57 5.57 0 0 1 -11.15 0z'/><rect x='7.44' y='17.44' width='9.12' height='3.3' rx='1.52'/><path d='M6.43 5.03H4.9a2.03 2.03 0 0 0 -2.03 2.03v0.5a3.55 3.55 0 0 0 3.8 3.55M17.57 5.03H19.1a2.03 2.03 0 0 1 2.03 2.03v0.5a3.55 3.55 0 0 1 -3.8 3.55M12 14.4V17.44'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.85h10.39V9.05a5.19 5.19 0 0 1 -10.39 0z'/><rect x='7.75' y='17.07' width='8.5' height='3.07' rx='1.42'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 5.51H5.39a1.89 1.89 0 0 0 -1.89 1.89v0.47a3.31 3.31 0 0 0 3.54 3.31M17.19 5.51H18.61a1.89 1.89 0 0 1 1.89 1.89v0.47a3.31 3.31 0 0 1 -3.54 3.31M12 14.24V17.07' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
