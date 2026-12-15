<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5a8.75 8.75 0 0 1-5 7.9v.6a1 1 0 0 1-1 1h-5.5a1 1 0 0 1-1-1v-.6a8.75 8.75 0 0 1-5-7.9z'/><path d='M9.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M14.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5a8.75 8.75 0 0 1-5 7.9v.6a1 1 0 0 1-1 1h-5.5a1 1 0 0 1-1-1v-.6a8.75 8.75 0 0 1-5-7.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M14.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 11h17.5a8.75 8.75 0 0 1-5 7.9v.6a1 1 0 0 1-1 1h-5.5a1 1 0 0 1-1-1v-.6a8.75 8.75 0 0 1-5-7.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11h17.5a8.75 8.75 0 0 1-5 7.9v.6a1 1 0 0 1-1 1h-5.5a1 1 0 0 1-1-1v-.6a8.75 8.75 0 0 1-5-7.9z'/><path d='M9.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M14.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
