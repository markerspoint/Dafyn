<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.12' y='6.88' width='6' height='10.5' rx='2' transform='rotate(45 11.12 12.88)'/><path d='M8.12 10.63h2.5M8.12 13.63h2.5' transform='rotate(45 11.12 12.88)'/><path d='M11.12 6.88V3.63M8.62 3.63h5M11.12 17.38v4.75' transform='rotate(45 11.12 12.88)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='8.12' y='6.88' width='6' height='10.5' rx='2' transform='rotate(45 11.12 12.88)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.12 10.63h2.5M8.12 13.63h2.5' transform='rotate(45 11.12 12.88)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.12' y='6.88' width='6' height='10.5' rx='2' transform='rotate(45 11.12 12.88)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.12 6.88V3.63M8.62 3.63h5M11.12 17.38v4.75' transform='rotate(45 11.12 12.88)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.12' y='6.88' width='6' height='10.5' rx='2' transform='rotate(45 11.12 12.88)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.12' y='6.88' width='6' height='10.5' rx='2' transform='rotate(45 11.12 12.88)'/><path d='M8.12 10.63h2.5M8.12 13.63h2.5' transform='rotate(45 11.12 12.88)'/><path d='M11.12 6.88V3.63M8.62 3.63h5M11.12 17.38v4.75' transform='rotate(45 11.12 12.88)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
