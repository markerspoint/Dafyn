<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.02' y='3.41' width='4.83' height='17.18' rx='2.15'/><rect x='14.15' y='3.41' width='4.83' height='17.18' rx='2.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4' width='4.5' height='16' rx='2'/><rect x='14' y='4' width='4.5' height='16' rx='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.02' y='3.41' width='4.83' height='17.18' rx='2.15'/><rect x='14.15' y='3.41' width='4.83' height='17.18' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.02' y='3.41' width='4.83' height='17.18' rx='2.15'/><rect x='14.15' y='3.41' width='4.83' height='17.18' rx='2.15'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4' width='4.5' height='16' rx='2'/><rect x='14' y='4' width='4.5' height='16' rx='2'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='4' width='4.5' height='16' rx='2'/><rect x='14' y='4' width='4.5' height='16' rx='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
