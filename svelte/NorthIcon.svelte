<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c0.4 0 0.74 0.19 0.93 0.55l4.54 9.07c0.4 0.84 -0.49 1.67 -1.33 1.28l-3.5 -1.73a1.48 1.48 0 0 0 -1.28 0L7.86 13.77c-0.84 0.4 -1.73 -0.44 -1.33 -1.28l4.54 -9.07c0.19 -0.34 0.55 -0.55 0.93 -0.55z'/><path d='M9.53 21.12v-4.44l4.93 4.44v-4.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.88c0.4 0 0.74 0.19 0.93 0.55l4.54 9.07c0.4 0.84 -0.49 1.67 -1.33 1.28l-3.5 -1.73a1.48 1.48 0 0 0 -1.28 0L7.86 13.77c-0.84 0.4 -1.73 -0.44 -1.33 -1.28l4.54 -9.07c0.19 -0.34 0.55 -0.55 0.93 -0.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88c0.4 0 0.74 0.19 0.93 0.55l4.54 9.07c0.4 0.84 -0.49 1.67 -1.33 1.28l-3.5 -1.73a1.48 1.48 0 0 0 -1.28 0L7.86 13.77c-0.84 0.4 -1.73 -0.44 -1.33 -1.28l4.54 -9.07c0.19 -0.34 0.55 -0.55 0.93 -0.55z'/><path d='M9.53 21.12v-4.44l4.93 4.44v-4.44'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c0.37 0 0.69 0.18 0.87 0.51l4.23 8.45c0.37 0.78 -0.46 1.56 -1.24 1.19l-3.26 -1.61a1.38 1.38 0 0 0 -1.19 0L8.14 13.65c-0.78 0.37 -1.61 -0.41 -1.24 -1.19l4.23 -8.45c0.18 -0.32 0.51 -0.51 0.87 -0.51z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.5v-4.14l4.59 4.14v-4.14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
