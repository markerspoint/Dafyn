<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14.25h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.85 8 3.15 3.15 0 0 0 7 14.25z'/><path d='M7.75 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M12 18.5l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M16.25 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14.25h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.85 8 3.15 3.15 0 0 0 7 14.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M12 18.5l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M16.25 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 14.25h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.85 8 3.15 3.15 0 0 0 7 14.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14.25h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.85 8 3.15 3.15 0 0 0 7 14.25z'/><path d='M7.75 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M12 18.5l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/><path d='M16.25 16.75l-1.2 1.9a1.4 1.4 0 1 0 2.4 0z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
