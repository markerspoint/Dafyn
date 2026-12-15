<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.66 9.22a6.34 6.34 0 0 1 12.7 0v3.44c0 1.06 0.42 2.01 1.16 2.75l0.42 0.42c0.53 0.53 0.16 1.32 -0.58 1.32H4.65c-0.74 0 -1.11 -0.79 -0.58 -1.32l0.42 -0.42A3.92 3.92 0 0 0 5.66 12.65z'/><path d='M9.89 20.06c0.53 0.63 1.27 1.06 2.11 1.06s1.59 -0.42 2.11 -1.06'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 9.41a5.91 5.91 0 0 1 11.83 0v3.2c0 0.99 0.39 1.87 1.08 2.56l0.39 0.39c0.49 0.49 0.15 1.23 -0.54 1.23H5.15c-0.69 0 -1.03 -0.74 -0.54 -1.23l0.39 -0.39A3.65 3.65 0 0 0 6.09 12.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.03 19.51c0.49 0.59 1.18 0.99 1.97 0.99s1.48 -0.39 1.97 -0.99' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.66 9.22a6.34 6.34 0 0 1 12.7 0v3.44c0 1.06 0.42 2.01 1.16 2.75l0.42 0.42c0.53 0.53 0.16 1.32 -0.58 1.32H4.65c-0.74 0 -1.11 -0.79 -0.58 -1.32l0.42 -0.42A3.92 3.92 0 0 0 5.66 12.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.66 9.22a6.34 6.34 0 0 1 12.7 0v3.44c0 1.06 0.42 2.01 1.16 2.75l0.42 0.42c0.53 0.53 0.16 1.32 -0.58 1.32H4.65c-0.74 0 -1.11 -0.79 -0.58 -1.32l0.42 -0.42A3.92 3.92 0 0 0 5.66 12.65z'/><path d='M9.89 20.06c0.53 0.63 1.27 1.06 2.11 1.06s1.59 -0.42 2.11 -1.06'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 9.41a5.91 5.91 0 0 1 11.83 0v3.2c0 0.99 0.39 1.87 1.08 2.56l0.39 0.39c0.49 0.49 0.15 1.23 -0.54 1.23H5.15c-0.69 0 -1.03 -0.74 -0.54 -1.23l0.39 -0.39A3.65 3.65 0 0 0 6.09 12.61z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.03 19.51c0.49 0.59 1.18 0.99 1.97 0.99s1.48 -0.39 1.97 -0.99' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
