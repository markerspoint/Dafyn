<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.92 9.35Q9.25 8.75 9.92 8.15L13.33 5.1Q14 4.5 14 5.4L14 12.1Q14 13 13.33 12.4Z'/><path d='M14 8.75C17.75 8.75 20.5 10.75 20.5 20'/><path d='M6 5.25L2.5 8.75L6 12.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.92 9.35Q9.25 8.75 9.92 8.15L13.33 5.1Q14 4.5 14 5.4L14 12.1Q14 13 13.33 12.4Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 8.75C17.75 8.75 20.5 10.75 20.5 20'/><path d='M6 5.25L2.5 8.75L6 12.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.92 9.35Q9.25 8.75 9.92 8.15L13.33 5.1Q14 4.5 14 5.4L14 12.1Q14 13 13.33 12.4Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.92 9.35Q9.25 8.75 9.92 8.15L13.33 5.1Q14 4.5 14 5.4L14 12.1Q14 13 13.33 12.4Z'/><path d='M14 8.75C17.75 8.75 20.5 10.75 20.5 20'/><path d='M6 5.25L2.5 8.75L6 12.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
