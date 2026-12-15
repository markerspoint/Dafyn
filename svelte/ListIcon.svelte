<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='4.49' cy='5.56' r='1.07'/><circle cx='4.49' cy='12' r='1.07'/><circle cx='4.49' cy='18.44' r='1.07'/><path d='M9.32 5.56H20.59M9.32 12H20.59M9.32 18.44H20.59'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='6' r='1.25'/><circle cx='5' cy='12' r='1.25'/><circle cx='5' cy='18' r='1.25'/><rect x='9.5' y='5.25' width='10.5' height='1.5' rx='0.75'/><rect x='9.5' y='11.25' width='10.5' height='1.5' rx='0.75'/><rect x='9.5' y='17.25' width='10.5' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='4.49' cy='5.56' r='1.34'/><circle cx='4.49' cy='12' r='1.34'/><circle cx='4.49' cy='18.44' r='1.34'/><rect x='9.32' y='4.75' width='11.27' height='1.61' rx='0.81'/><rect x='9.32' y='11.19' width='11.27' height='1.61' rx='0.81'/><rect x='9.32' y='17.64' width='11.27' height='1.61' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='4.49' cy='5.56' r='1.07'/><circle cx='4.49' cy='12' r='1.07'/><circle cx='4.49' cy='18.44' r='1.07'/><path d='M9.32 5.56H20.59M9.32 12H20.59M9.32 18.44H20.59'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='6' r='1.25'/><circle cx='5' cy='12' r='1.25'/><circle cx='5' cy='18' r='1.25'/><rect x='9.5' y='5.25' width='10.5' height='1.5' rx='0.75'/><rect x='9.5' y='11.25' width='10.5' height='1.5' rx='0.75'/><rect x='9.5' y='17.25' width='10.5' height='1.5' rx='0.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
