<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><path d='M10.35 9.64v2.6M13.65 9.64v2.6'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/><path d='M5.86 20.5h12.28'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><rect x='10.11' y='8.46' width='3.78' height='4.72' rx='0.94'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 20.5h12.28' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><rect x='10.11' y='8.46' width='3.78' height='4.72' rx='0.94'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><path d='M10.35 9.64v2.6M13.65 9.64v2.6'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/><path d='M5.86 20.5h12.28'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><rect x='10.11' y='8.46' width='3.78' height='4.72' rx='0.94'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 20.5h12.28' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
