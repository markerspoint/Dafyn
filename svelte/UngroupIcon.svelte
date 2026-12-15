<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.51' height='7.51' rx='2.68'/><rect x='13.61' y='13.61' width='7.51' height='7.51' rx='2.68'/><path d='M15.76 2.88h1.07a4.29 4.29 0 0 1 4.29 4.29v1.07M8.24 21.12h-1.07a4.29 4.29 0 0 1 -4.29 -4.29v-1.07'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 3.5h1a4 4 0 0 1 4 4v1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='7.51' height='7.51' rx='2.68'/><rect x='13.61' y='13.61' width='7.51' height='7.51' rx='2.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.51' height='7.51' rx='2.68'/><rect x='13.61' y='13.61' width='7.51' height='7.51' rx='2.68'/><path d='M15.76 2.88h1.07a4.29 4.29 0 0 1 4.29 4.29v1.07M8.24 21.12h-1.07a4.29 4.29 0 0 1 -4.29 -4.29v-1.07'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 3.5h1a4 4 0 0 1 4 4v1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
