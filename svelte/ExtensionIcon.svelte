<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
