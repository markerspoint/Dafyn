<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
