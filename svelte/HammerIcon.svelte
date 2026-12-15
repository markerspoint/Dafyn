<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 5.26h10.56a1.92 1.92 0 0 1 1.92 1.92v0.96a1.92 1.92 0 0 1 -1.92 1.92h-10.56a1.92 1.92 0 0 1 -1.92 -1.92V7.18a1.92 1.92 0 0 1 1.92 -1.92z' transform='rotate(45 10.1 13.9)'/><path d='M8.42 10.06v10.8a1.68 1.68 0 0 0 3.36 0V10.06' transform='rotate(45 10.1 13.9)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.94 10.06h4.32' transform='rotate(45 10.1 13.9)' stroke-width='1.5'/><path d='M10.1 16.3v3.36' transform='rotate(45 10.1 13.9)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 5.26h10.56a1.92 1.92 0 0 1 1.92 1.92v0.96a1.92 1.92 0 0 1 -1.92 1.92h-10.56a1.92 1.92 0 0 1 -1.92 -1.92V7.18a1.92 1.92 0 0 1 1.92 -1.92z' transform='rotate(45 10.1 13.9)'/><rect x='8.42' y='10.06' width='3.36' height='12.48' rx='1.68' transform='rotate(45 10.1 13.9)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.82 5.26h10.56a1.92 1.92 0 0 1 1.92 1.92v0.96a1.92 1.92 0 0 1 -1.92 1.92h-10.56a1.92 1.92 0 0 1 -1.92 -1.92V7.18a1.92 1.92 0 0 1 1.92 -1.92z' transform='rotate(45 10.1 13.9)'/><rect x='8.42' y='10.06' width='3.36' height='12.48' rx='1.68' transform='rotate(45 10.1 13.9)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.82 5.26h10.56a1.92 1.92 0 0 1 1.92 1.92v0.96a1.92 1.92 0 0 1 -1.92 1.92h-10.56a1.92 1.92 0 0 1 -1.92 -1.92V7.18a1.92 1.92 0 0 1 1.92 -1.92z' transform='rotate(45 10.1 13.9)'/><path d='M8.42 10.06v10.8a1.68 1.68 0 0 0 3.36 0V10.06' transform='rotate(45 10.1 13.9)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
