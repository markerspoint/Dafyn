<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
