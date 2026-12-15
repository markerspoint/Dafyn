<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='1.5' width='5.5' height='6.5' rx='2.75' transform='rotate(45 12 12)'/><rect x='7.25' y='8' width='9.5' height='2.75' rx='1.375' transform='rotate(45 12 12)'/><path d='M10.25 10.75v6.75l1.75 3.5 1.75-3.5v-6.75' transform='rotate(45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='1.5' width='5.5' height='6.5' rx='2.75' transform='rotate(45 12 12)'/><rect x='7.25' y='8' width='9.5' height='2.75' rx='1.375' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10.75v6.75l1.75 3.5 1.75-3.5v-6.75' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.25' y='1.5' width='5.5' height='6.5' rx='2.75' transform='rotate(45 12 12)'/><rect x='7.25' y='8' width='9.5' height='2.75' rx='1.375' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='1.5' width='5.5' height='6.5' rx='2.75' transform='rotate(45 12 12)'/><rect x='7.25' y='8' width='9.5' height='2.75' rx='1.375' transform='rotate(45 12 12)'/><path d='M10.25 10.75v6.75l1.75 3.5 1.75-3.5v-6.75' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
