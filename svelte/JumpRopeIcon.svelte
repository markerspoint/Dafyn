<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.08' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(20 8.72 17.19)'/><rect x='13.64' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(-20 15.28 17.19)'/><path d='M9.75 14C5.91 13.06 3.56 10.63 3.56 7.96 3.56 5.14 7.31 3.5 12 3.5s8.44 1.64 8.44 4.45c0 2.67 -2.34 5.11 -6.19 6.05'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.08' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(20 8.72 17.19)'/><rect x='13.64' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(-20 15.28 17.19)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 14C5.91 13.06 3.56 10.63 3.56 7.96 3.56 5.14 7.31 3.5 12 3.5s8.44 1.64 8.44 4.45c0 2.67 -2.34 5.11 -6.19 6.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.08' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(20 8.72 17.19)'/><rect x='13.64' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(-20 15.28 17.19)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.08' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(20 8.72 17.19)'/><rect x='13.64' y='13.81' width='3.28' height='6.8' rx='1.64' transform='rotate(-20 15.28 17.19)'/><path d='M9.75 14C5.91 13.06 3.56 10.63 3.56 7.96 3.56 5.14 7.31 3.5 12 3.5s8.44 1.64 8.44 4.45c0 2.67 -2.34 5.11 -6.19 6.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
