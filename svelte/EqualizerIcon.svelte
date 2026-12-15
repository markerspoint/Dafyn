<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='10.93' width='3.22' height='10.2' rx='1.61'/><rect x='10.39' y='2.88' width='3.22' height='18.25' rx='1.61'/><rect x='17.9' y='7.17' width='3.22' height='13.96' rx='1.61'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
