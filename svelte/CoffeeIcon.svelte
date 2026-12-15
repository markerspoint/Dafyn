<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5h12v5.75a4.25 4.25 0 0 1-4.25 4.25h-3.5A4.25 4.25 0 0 1 3.5 15.25z'/><path d='M15.5 11h1.25a2.75 2.75 0 0 1 0 5.5H15.5'/><path d='M7.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M11.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5h12v5.75a4.25 4.25 0 0 1-4.25 4.25h-3.5A4.25 4.25 0 0 1 3.5 15.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 11h1.25a2.75 2.75 0 0 1 0 5.5H15.5'/><path d='M7.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M11.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.5h12v5.75a4.25 4.25 0 0 1-4.25 4.25h-3.5A4.25 4.25 0 0 1 3.5 15.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5h12v5.75a4.25 4.25 0 0 1-4.25 4.25h-3.5A4.25 4.25 0 0 1 3.5 15.25z'/><path d='M15.5 11h1.25a2.75 2.75 0 0 1 0 5.5H15.5'/><path d='M7.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25M11.5 2.75c-.75.75-.75 1.5 0 2.25s.75 1.5 0 2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
