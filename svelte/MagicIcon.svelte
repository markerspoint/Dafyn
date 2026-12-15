<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9 15)' x='2.75' y='13.25' width='12.5' height='3.5' rx='1.75'/><path d='M17 3c.35 2.1 1.9 3.65 4 4-2.1.35-3.65 1.9-4 4-.35-2.1-1.9-3.65-4-4 2.1-.35 3.65-1.9 4-4z'/><path d='M8.25 3.5v3.5M6.5 5.25H10'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9 15)' x='2.75' y='13.25' width='12.5' height='3.5' rx='1.75'/><path d='M17 3c.35 2.1 1.9 3.65 4 4-2.1.35-3.65 1.9-4 4-.35-2.1-1.9-3.65-4-4 2.1-.35 3.65-1.9 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 3.5v3.5M6.5 5.25H10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect transform='rotate(-45 9 15)' x='2.75' y='13.25' width='12.5' height='3.5' rx='1.75'/><path d='M17 3c.35 2.1 1.9 3.65 4 4-2.1.35-3.65 1.9-4 4-.35-2.1-1.9-3.65-4-4 2.1-.35 3.65-1.9 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9 15)' x='2.75' y='13.25' width='12.5' height='3.5' rx='1.75'/><path d='M17 3c.35 2.1 1.9 3.65 4 4-2.1.35-3.65 1.9-4 4-.35-2.1-1.9-3.65-4-4 2.1-.35 3.65-1.9 4-4z'/><path d='M8.25 3.5v3.5M6.5 5.25H10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
