<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.49H20.59M7.17 9.58H16.83M3.41 14.42H20.59M8.24 19.51H15.76'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='7.5' y='9.0' width='9.0' height='1.5' rx='0.75'/><rect x='4' y='13.5' width='16' height='1.5' rx='0.75'/><rect x='8.5' y='18.25' width='7.0' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.41' y='3.68' width='17.18' height='1.61' rx='0.81'/><rect x='7.17' y='8.78' width='9.66' height='1.61' rx='0.81'/><rect x='3.41' y='13.61' width='17.18' height='1.61' rx='0.81'/><rect x='8.24' y='18.71' width='7.51' height='1.61' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.49H20.59M7.17 9.58H16.83M3.41 14.42H20.59M8.24 19.51H15.76'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='7.5' y='9.0' width='9.0' height='1.5' rx='0.75'/><rect x='4' y='13.5' width='16' height='1.5' rx='0.75'/><rect x='8.5' y='18.25' width='7.0' height='1.5' rx='0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
