<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 4.25V9.57a3.1 3.1 0 0 0 6.2 0V4.25M12 12.67v1.55'/><rect x='10.89' y='14.22' width='2.21' height='5.54' rx='1.11'/><path d='M5.36 5.58a5.31 5.31 0 0 0 0 4.43M18.64 5.58a5.31 5.31 0 0 1 0 4.43'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.89' y='14.22' width='2.21' height='5.54' rx='1.11'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 4.25V9.57a3.1 3.1 0 0 0 6.2 0V4.25M12 12.67v1.55'/><path d='M5.36 5.58a5.31 5.31 0 0 0 0 4.43M18.64 5.58a5.31 5.31 0 0 1 0 4.43'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.89' y='14.22' width='2.21' height='5.54' rx='1.11'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 4.25V9.57a3.1 3.1 0 0 0 6.2 0V4.25M12 12.67v1.55'/><rect x='10.89' y='14.22' width='2.21' height='5.54' rx='1.11'/><path d='M5.36 5.58a5.31 5.31 0 0 0 0 4.43M18.64 5.58a5.31 5.31 0 0 1 0 4.43'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.89' y='14.22' width='2.21' height='5.54' rx='1.11'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.9 4.25V9.57a3.1 3.1 0 0 0 6.2 0V4.25M12 12.67v1.55'/><path d='M5.36 5.58a5.31 5.31 0 0 0 0 4.43M18.64 5.58a5.31 5.31 0 0 1 0 4.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
