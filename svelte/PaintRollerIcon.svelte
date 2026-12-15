<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='15' height='6' rx='2.5'/><rect x='10.5' y='14' width='3' height='7.5' rx='1.5'/><path d='M18 6h1.5a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H13a1 1 0 0 0-1 1V14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='15' height='6' rx='2.5'/><rect x='10.5' y='14' width='3' height='7.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18 6h1.5a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H13a1 1 0 0 0-1 1V14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3' width='15' height='6' rx='2.5'/><rect x='10.5' y='14' width='3' height='7.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='15' height='6' rx='2.5'/><rect x='10.5' y='14' width='3' height='7.5' rx='1.5'/><path d='M18 6h1.5a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H13a1 1 0 0 0-1 1V14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
