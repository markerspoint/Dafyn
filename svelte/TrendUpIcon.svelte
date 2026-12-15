<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
