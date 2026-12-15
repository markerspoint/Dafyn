<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/><path d='M15.8 3.5h3.96l-3.96 4.45h3.96'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.8 3.5h3.96l-3.96 4.45h3.96' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/><path d='M15.8 3.5h3.96l-3.96 4.45h3.96'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.8 3.5h3.96l-3.96 4.45h3.96' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
