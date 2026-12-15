<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.9' y='4.15' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 6.25)'/><rect x='15.65' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 17.75 12)'/><rect x='9.9' y='15.65' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 17.75)'/><rect x='4.15' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 6.25 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.9' y='4.15' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 6.25)'/><rect x='15.65' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 17.75 12)'/><rect x='9.9' y='15.65' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 17.75)'/><rect x='4.15' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 6.25 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.9' y='4.15' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 6.25)'/><rect x='15.65' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 17.75 12)'/><rect x='9.9' y='15.65' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 17.75)'/><rect x='4.15' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 6.25 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.9' y='4.15' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 6.25)'/><rect x='15.65' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 17.75 12)'/><rect x='9.9' y='15.65' width='4.2' height='4.2' rx='1.1' transform='rotate(45 12 17.75)'/><rect x='4.15' y='9.9' width='4.2' height='4.2' rx='1.1' transform='rotate(45 6.25 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
