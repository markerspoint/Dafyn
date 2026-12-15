<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.7 10H16.3A2.75 2.75 0 1 1 20.15 12 2.75 2.75 0 1 1 16.3 14H7.7A2.75 2.75 0 1 1 3.85 12 2.75 2.75 0 1 1 7.7 10z' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.7 10H16.3A2.75 2.75 0 1 1 20.15 12 2.75 2.75 0 1 1 16.3 14H7.7A2.75 2.75 0 1 1 3.85 12 2.75 2.75 0 1 1 7.7 10z' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.7 10H16.3A2.75 2.75 0 1 1 20.15 12 2.75 2.75 0 1 1 16.3 14H7.7A2.75 2.75 0 1 1 3.85 12 2.75 2.75 0 1 1 7.7 10z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.7 10H16.3A2.75 2.75 0 1 1 20.15 12 2.75 2.75 0 1 1 16.3 14H7.7A2.75 2.75 0 1 1 3.85 12 2.75 2.75 0 1 1 7.7 10z' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
