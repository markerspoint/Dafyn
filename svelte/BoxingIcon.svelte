<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.33' y='3.5' width='12.45' height='11.97' rx='4.79'/><path d='M7.33 9.01H6.61A2.39 2.39 0 0 0 4.22 11.4v0.48A3.59 3.59 0 0 0 7.81 15.47'/><path d='M9.01 15.47v3.11a1.92 1.92 0 0 0 1.92 1.92h5.75a1.92 1.92 0 0 0 1.92 -1.92V15.47'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.33' y='3.5' width='12.45' height='11.97' rx='4.79'/><path d='M7.33 9.01H6.61A2.39 2.39 0 0 0 4.22 11.4v0.48A3.59 3.59 0 0 0 7.81 15.47V9.01z'/><rect x='9.01' y='13.08' width='9.58' height='7.42' rx='1.92'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.01 15.47h9.58' stroke-width='1.5'/><path d='M7.91 9.49v4.31' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.33' y='3.5' width='12.45' height='11.97' rx='4.79'/><path d='M7.33 9.01H6.61A2.39 2.39 0 0 0 4.22 11.4v0.48A3.59 3.59 0 0 0 7.81 15.47V9.01z'/><rect x='9.01' y='13.08' width='9.58' height='7.42' rx='1.92'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.33' y='3.5' width='12.45' height='11.97' rx='4.79'/><path d='M7.33 9.01H6.61A2.39 2.39 0 0 0 4.22 11.4v0.48A3.59 3.59 0 0 0 7.81 15.47V9.01z'/><rect x='9.01' y='13.08' width='9.58' height='7.42' rx='1.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.33' y='3.5' width='12.45' height='11.97' rx='4.79'/><path d='M7.33 9.01H6.61A2.39 2.39 0 0 0 4.22 11.4v0.48A3.59 3.59 0 0 0 7.81 15.47'/><path d='M9.01 15.47v3.11a1.92 1.92 0 0 0 1.92 1.92h5.75a1.92 1.92 0 0 0 1.92 -1.92V15.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
