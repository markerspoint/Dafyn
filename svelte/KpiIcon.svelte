<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='13.61' width='5.37' height='7.51' rx='1.88'/><rect x='12' y='10.39' width='5.37' height='10.73' rx='1.88'/><path d='M14.68 2.88h5.9l-1.88 2.68L20.59 8.24h-5.9z'/><path d='M14.68 10.39v-7.51'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 10.5v-7' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.41' y='13.61' width='5.37' height='7.51' rx='1.88'/><rect x='12' y='10.39' width='5.37' height='10.73' rx='1.88'/><path d='M14.68 2.88h5.9l-1.88 2.68L20.59 8.24h-5.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='13.61' width='5.37' height='7.51' rx='1.88'/><rect x='12' y='10.39' width='5.37' height='10.73' rx='1.88'/><path d='M14.68 2.88h5.9l-1.88 2.68L20.59 8.24h-5.9z'/><path d='M14.68 10.39v-7.51'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 10.5v-7' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
