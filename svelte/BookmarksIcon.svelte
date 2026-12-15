<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.96 10.15a2.73 2.73 0 0 1 2.73 -2.73h5.45a2.73 2.73 0 0 1 2.73 2.73v8.72c0 0.73 -0.86 1.14 -1.45 0.68l-4 -2.68-4 2.68c-0.59 0.45 -1.45 0.05 -1.45 -0.68z'/><path d='M8.82 4.25h7.04a3.18 3.18 0 0 1 3.18 3.18v9.54'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 9.85a3.17 3.17 0 0 1 3.17 -3.17h6.33a3.17 3.17 0 0 1 3.17 3.17v10.13c0 0.85 -1 1.32 -1.68 0.79l-4.65 -3.11-4.65 3.11c-0.69 0.52 -1.68 0.06 -1.68 -0.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.31 3h8.18a3.69 3.69 0 0 1 3.69 3.69v11.08' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.96 10.15a2.73 2.73 0 0 1 2.73 -2.73h5.45a2.73 2.73 0 0 1 2.73 2.73v8.72c0 0.73 -0.86 1.14 -1.45 0.68l-4 -2.68-4 2.68c-0.59 0.45 -1.45 0.05 -1.45 -0.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.96 10.15a2.73 2.73 0 0 1 2.73 -2.73h5.45a2.73 2.73 0 0 1 2.73 2.73v8.72c0 0.73 -0.86 1.14 -1.45 0.68l-4 -2.68-4 2.68c-0.59 0.45 -1.45 0.05 -1.45 -0.68z'/><path d='M8.82 4.25h7.04a3.18 3.18 0 0 1 3.18 3.18v9.54'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 9.85a3.17 3.17 0 0 1 3.17 -3.17h6.33a3.17 3.17 0 0 1 3.17 3.17v10.13c0 0.85 -1 1.32 -1.68 0.79l-4.65 -3.11-4.65 3.11c-0.69 0.52 -1.68 0.06 -1.68 -0.79z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.31 3h8.18a3.69 3.69 0 0 1 3.69 3.69v11.08' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
