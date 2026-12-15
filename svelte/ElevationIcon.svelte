<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.14l4.79 -6.46 2.87 3.11 3.59 -5.27 5.51 8.62z'/><path d='M18.34 9.37V3.86M16.19 6.01l2.15 -2.15L20.5 6.01'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.14l4.79 -6.46 2.87 3.11 3.59 -5.27 5.51 8.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.34 9.37V3.86M16.19 6.01l2.15 -2.15L20.5 6.01' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.14l4.79 -6.46 2.87 3.11 3.59 -5.27 5.51 8.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.14l4.79 -6.46 2.87 3.11 3.59 -5.27 5.51 8.62z'/><path d='M18.34 9.37V3.86M16.19 6.01l2.15 -2.15L20.5 6.01'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.14l4.79 -6.46 2.87 3.11 3.59 -5.27 5.51 8.62z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.34 9.37V3.86M16.19 6.01l2.15 -2.15L20.5 6.01' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
