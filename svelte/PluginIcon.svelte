<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 9a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 9v2a6.5 6.5 0 0 1-13 0z'/><path d='M9 3.5v4M15 3.5v4M12 17.5v3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 9a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 9v2a6.5 6.5 0 0 1-13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5v4M15 3.5v4M12 17.5v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 9a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 9v2a6.5 6.5 0 0 1-13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 9a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 9v2a6.5 6.5 0 0 1-13 0z'/><path d='M9 3.5v4M15 3.5v4M12 17.5v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
