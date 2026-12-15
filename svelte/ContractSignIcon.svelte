<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.15 3.5H9.01a3.68 3.68 0 0 0 -3.68 3.68v9.65a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.01z'/><path d='M13.15 3.73v2.99a2.3 2.3 0 0 0 2.3 2.3H18.43'/><path d='M8.78 12.23h6.43'/><path d='M8.55 16.82c0.69 -1.61 1.61 -1.84 1.84 -0.46s1.15 1.15 2.07 -0.23c0.46 -0.69 1.15 -0.46 1.61 0.46h0.92'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.15 3.73v2.99a2.3 2.3 0 0 0 2.3 2.3H18.43' stroke-width='1.75'/><path d='M8.78 12.23h6.43'/><path d='M8.55 16.82c0.69 -1.61 1.61 -1.84 1.84 -0.46s1.15 1.15 2.07 -0.23c0.46 -0.69 1.15 -0.46 1.61 0.46h0.92' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.15 3.5H9.01a3.68 3.68 0 0 0 -3.68 3.68v9.65a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.01z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.15 3.5H9.01a3.68 3.68 0 0 0 -3.68 3.68v9.65a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.15 3.5H9.01a3.68 3.68 0 0 0 -3.68 3.68v9.65a3.68 3.68 0 0 0 3.68 3.68h5.97a3.68 3.68 0 0 0 3.68 -3.68V9.01z'/><path d='M13.15 3.73v2.99a2.3 2.3 0 0 0 2.3 2.3H18.43'/><path d='M8.78 12.23h6.43'/><path d='M8.55 16.82c0.69 -1.61 1.61 -1.84 1.84 -0.46s1.15 1.15 2.07 -0.23c0.46 -0.69 1.15 -0.46 1.61 0.46h0.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
