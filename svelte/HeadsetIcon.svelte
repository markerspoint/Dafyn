<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14v-2a8.25 8.25 0 0 1 16.5 0v2'/><rect x='3.5' y='12.5' width='4.5' height='6.5' rx='2'/><rect x='16' y='12.5' width='4.5' height='6.5' rx='2'/><path d='M18.25 19a2.5 2.5 0 0 1-2.5 2.5H13.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='4.5' height='6.5' rx='2'/><rect x='16' y='12.5' width='4.5' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14v-2a8.25 8.25 0 0 1 16.5 0v2'/><path d='M18.25 19a2.5 2.5 0 0 1-2.5 2.5H13.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='12.5' width='4.5' height='6.5' rx='2'/><rect x='16' y='12.5' width='4.5' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14v-2a8.25 8.25 0 0 1 16.5 0v2'/><rect x='3.5' y='12.5' width='4.5' height='6.5' rx='2'/><rect x='16' y='12.5' width='4.5' height='6.5' rx='2'/><path d='M18.25 19a2.5 2.5 0 0 1-2.5 2.5H13.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
