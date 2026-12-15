<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.6 2.5H8.9a1 1 0 0 0-.94.66l-3.1 8.9a1 1 0 0 0 .94 1.34H9.5l-2.3 7.2c-.17.53.5.9.86.48l9.6-11.3a.8.8 0 0 0-.6-1.33H13.2l1.33-5.6a.8.8 0 0 0-.78-.99z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.6 2.5H8.9a1 1 0 0 0-.94.66l-3.1 8.9a1 1 0 0 0 .94 1.34H9.5l-2.3 7.2c-.17.53.5.9.86.48l9.6-11.3a.8.8 0 0 0-.6-1.33H13.2l1.33-5.6a.8.8 0 0 0-.78-.99z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.6 2.5H8.9a1 1 0 0 0-.94.66l-3.1 8.9a1 1 0 0 0 .94 1.34H9.5l-2.3 7.2c-.17.53.5.9.86.48l9.6-11.3a.8.8 0 0 0-.6-1.33H13.2l1.33-5.6a.8.8 0 0 0-.78-.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.6 2.5H8.9a1 1 0 0 0-.94.66l-3.1 8.9a1 1 0 0 0 .94 1.34H9.5l-2.3 7.2c-.17.53.5.9.86.48l9.6-11.3a.8.8 0 0 0-.6-1.33H13.2l1.33-5.6a.8.8 0 0 0-.78-.99z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
