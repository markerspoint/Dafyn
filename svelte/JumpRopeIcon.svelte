<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(20 8.5 17.6)'/><rect x='13.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(-20 15.5 17.6)'/><path d='M9.6 14.2C5.5 13.2 3 10.6 3 7.75 3 4.75 7 3 12 3s9 1.75 9 4.75c0 2.85-2.5 5.45-6.6 6.45'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(20 8.5 17.6)'/><rect x='13.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(-20 15.5 17.6)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.6 14.2C5.5 13.2 3 10.6 3 7.75 3 4.75 7 3 12 3s9 1.75 9 4.75c0 2.85-2.5 5.45-6.6 6.45'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(20 8.5 17.6)'/><rect x='13.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(-20 15.5 17.6)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(20 8.5 17.6)'/><rect x='13.75' y='14' width='3.5' height='7.25' rx='1.75' transform='rotate(-20 15.5 17.6)'/><path d='M9.6 14.2C5.5 13.2 3 10.6 3 7.75 3 4.75 7 3 12 3s9 1.75 9 4.75c0 2.85-2.5 5.45-6.6 6.45'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
