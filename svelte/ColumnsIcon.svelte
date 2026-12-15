<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='10.12' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='16.83' y='3.41' width='3.76' height='17.18' rx='1.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.41' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='10.12' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='16.83' y='3.41' width='3.76' height='17.18' rx='1.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='10.12' y='3.41' width='3.76' height='17.18' rx='1.88'/><rect x='16.83' y='3.41' width='3.76' height='17.18' rx='1.88'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
