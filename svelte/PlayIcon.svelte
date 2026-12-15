<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
