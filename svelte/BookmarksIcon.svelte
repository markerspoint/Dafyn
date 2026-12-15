<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.71 9.82a3.21 3.21 0 0 1 3.21 -3.21h6.42a3.21 3.21 0 0 1 3.21 3.21v10.27c0 0.86 -1.01 1.34 -1.71 0.8l-4.71 -3.16-4.71 3.16c-0.69 0.53 -1.71 0.06 -1.71 -0.8z'/><path d='M8.26 2.88h8.29a3.74 3.74 0 0 1 3.74 3.74v11.23'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 9.85a3.17 3.17 0 0 1 3.17 -3.17h6.33a3.17 3.17 0 0 1 3.17 3.17v10.13c0 0.85 -1 1.32 -1.68 0.79l-4.65 -3.11-4.65 3.11c-0.69 0.52 -1.68 0.06 -1.68 -0.79z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.31 3h8.18a3.69 3.69 0 0 1 3.69 3.69v11.08' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.71 9.82a3.21 3.21 0 0 1 3.21 -3.21h6.42a3.21 3.21 0 0 1 3.21 3.21v10.27c0 0.86 -1.01 1.34 -1.71 0.8l-4.71 -3.16-4.71 3.16c-0.69 0.53 -1.71 0.06 -1.71 -0.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.71 9.82a3.21 3.21 0 0 1 3.21 -3.21h6.42a3.21 3.21 0 0 1 3.21 3.21v10.27c0 0.86 -1.01 1.34 -1.71 0.8l-4.71 -3.16-4.71 3.16c-0.69 0.53 -1.71 0.06 -1.71 -0.8z'/><path d='M8.26 2.88h8.29a3.74 3.74 0 0 1 3.74 3.74v11.23'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 9.85a3.17 3.17 0 0 1 3.17 -3.17h6.33a3.17 3.17 0 0 1 3.17 3.17v10.13c0 0.85 -1 1.32 -1.68 0.79l-4.65 -3.11-4.65 3.11c-0.69 0.52 -1.68 0.06 -1.68 -0.79z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.31 3h8.18a3.69 3.69 0 0 1 3.69 3.69v11.08' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
