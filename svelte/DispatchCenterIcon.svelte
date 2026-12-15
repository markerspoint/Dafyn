<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='4.29' height='6.98' rx='2.15'/><rect x='16.83' y='10.93' width='4.29' height='6.98' rx='2.15'/><path d='M4.49 12v-1.07a7.51 7.51 0 0 1 15.03 0v1.07'/><path d='M18.98 17.64v0.27a2.68 2.68 0 0 1 -2.68 2.68h-2.68'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='4' height='6.5' rx='2'/><rect x='16.5' y='11' width='4' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12v-1a7 7 0 0 1 14 0v1' stroke-width='1.5'/><path d='M18.5 17.25v0.25a2.5 2.5 0 0 1 -2.5 2.5h-2.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='10.93' width='4.29' height='6.98' rx='2.15'/><rect x='16.83' y='10.93' width='4.29' height='6.98' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='4.29' height='6.98' rx='2.15'/><rect x='16.83' y='10.93' width='4.29' height='6.98' rx='2.15'/><path d='M4.49 12v-1.07a7.51 7.51 0 0 1 15.03 0v1.07'/><path d='M18.98 17.64v0.27a2.68 2.68 0 0 1 -2.68 2.68h-2.68'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='4' height='6.5' rx='2'/><rect x='16.5' y='11' width='4' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 12v-1a7 7 0 0 1 14 0v1' stroke-width='1.5'/><path d='M18.5 17.25v0.25a2.5 2.5 0 0 1 -2.5 2.5h-2.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
