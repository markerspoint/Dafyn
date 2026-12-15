<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.25h12v5.25a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z'/><path d='M16 10.75h1a2.75 2.75 0 0 1 0 5.5h-1.5'/><path d='M8 3.5c-.75.75-.75 1.75 0 2.5M12 3.5c-.75.75-.75 1.75 0 2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.25h12v5.25a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16 10.75h1a2.75 2.75 0 0 1 0 5.5h-1.5'/><path d='M8 3.5c-.75.75-.75 1.75 0 2.5M12 3.5c-.75.75-.75 1.75 0 2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 9.25h12v5.25a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.25h12v5.25a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z'/><path d='M16 10.75h1a2.75 2.75 0 0 1 0 5.5h-1.5'/><path d='M8 3.5c-.75.75-.75 1.75 0 2.5M12 3.5c-.75.75-.75 1.75 0 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
