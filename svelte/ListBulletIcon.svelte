<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='6' r='1.25'/><circle cx='5.25' cy='12' r='1.25'/><circle cx='5.25' cy='18' r='1.25'/><path d='M10 6H20M10 12H20M10 18H20'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='5.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='11.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='17.25' width='10' height='1.5' rx='0.75'/><circle cx='5.25' cy='6' r='1.5'/><circle cx='5.25' cy='12' r='1.5'/><circle cx='5.25' cy='18' r='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10' y='5.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='11.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='17.25' width='10' height='1.5' rx='0.75'/><circle cx='5.25' cy='6' r='1.5'/><circle cx='5.25' cy='12' r='1.5'/><circle cx='5.25' cy='18' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='6' r='1.25'/><circle cx='5.25' cy='12' r='1.25'/><circle cx='5.25' cy='18' r='1.25'/><path d='M10 6H20M10 12H20M10 18H20'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='5.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='11.25' width='10' height='1.5' rx='0.75'/><rect x='10' y='17.25' width='10' height='1.5' rx='0.75'/><circle cx='5.25' cy='6' r='1.5'/><circle cx='5.25' cy='12' r='1.5'/><circle cx='5.25' cy='18' r='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
