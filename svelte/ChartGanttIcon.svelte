<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
