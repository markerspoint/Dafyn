<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.23 -1.01 -3.8 -1.29 -5.31 0.39-1.84 2.07 -1.06 5.76 1.12 7.38 1.12 0.84 2.52 0.89 4.19 0.11 1.68 0.78 3.07 0.73 4.19 -0.11 2.18 -1.62 2.96 -5.31 1.12 -7.38-1.51 -1.68 -4.08 -1.4 -5.31 -0.39z'/><path d='M12 7c0 -1.4 0.7 -2.56 1.86 -3.49'/><path d='M12 16.54v3.96M9.9 18.41 12 20.5l2.1 -2.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.23 -1.01 -3.8 -1.29 -5.31 0.39-1.84 2.07 -1.06 5.76 1.12 7.38 1.12 0.84 2.52 0.89 4.19 0.11 1.68 0.78 3.07 0.73 4.19 -0.11 2.18 -1.62 2.96 -5.31 1.12 -7.38-1.51 -1.68 -4.08 -1.4 -5.31 -0.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c0 -1.4 0.7 -2.56 1.86 -3.49'/><path d='M12 16.54v3.96M9.9 18.41 12 20.5l2.1 -2.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7c-1.23 -1.01 -3.8 -1.29 -5.31 0.39-1.84 2.07 -1.06 5.76 1.12 7.38 1.12 0.84 2.52 0.89 4.19 0.11 1.68 0.78 3.07 0.73 4.19 -0.11 2.18 -1.62 2.96 -5.31 1.12 -7.38-1.51 -1.68 -4.08 -1.4 -5.31 -0.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.23 -1.01 -3.8 -1.29 -5.31 0.39-1.84 2.07 -1.06 5.76 1.12 7.38 1.12 0.84 2.52 0.89 4.19 0.11 1.68 0.78 3.07 0.73 4.19 -0.11 2.18 -1.62 2.96 -5.31 1.12 -7.38-1.51 -1.68 -4.08 -1.4 -5.31 -0.39z'/><path d='M12 7c0 -1.4 0.7 -2.56 1.86 -3.49'/><path d='M12 16.54v3.96M9.9 18.41 12 20.5l2.1 -2.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
