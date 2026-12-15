<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.75C6 16.5 6 12 4.75 8.5h7c-1.25 3.5-1.25 8 1.25 12.25z'/><path d='M14 20.75c1.6-2.75 1.6-5.5.85-8h4.9c-.75 2.5-.75 5.25.85 8z'/><path d='M4.75 5.75a2 2 0 0 1 3.5-1.4 2 2 0 0 1 3.5 1.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.75C6 16.5 6 12 4.75 8.5h7c-1.25 3.5-1.25 8 1.25 12.25z'/><path d='M14 20.75c1.6-2.75 1.6-5.5.85-8h4.9c-.75 2.5-.75 5.25.85 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 5.75a2 2 0 0 1 3.5-1.4 2 2 0 0 1 3.5 1.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.75C6 16.5 6 12 4.75 8.5h7c-1.25 3.5-1.25 8 1.25 12.25z'/><path d='M14 20.75c1.6-2.75 1.6-5.5.85-8h4.9c-.75 2.5-.75 5.25.85 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.75C6 16.5 6 12 4.75 8.5h7c-1.25 3.5-1.25 8 1.25 12.25z'/><path d='M14 20.75c1.6-2.75 1.6-5.5.85-8h4.9c-.75 2.5-.75 5.25.85 8z'/><path d='M4.75 5.75a2 2 0 0 1 3.5-1.4 2 2 0 0 1 3.5 1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
