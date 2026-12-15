<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.84 14.92V4.17a1.75 1.75 0 0 1 3.5 0V14.92a3.5 3.5 0 1 1 -3.5 0z' transform='rotate(35 11.59 11.42)'/><path d='M11.59 17.67V10.42' transform='rotate(35 11.59 11.42)'/><path d='M15.34 5.92h2.25M15.34 9.42h1.5' transform='rotate(35 11.59 11.42)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.84 14.92V4.17a1.75 1.75 0 0 1 3.5 0V14.92a3.5 3.5 0 1 1 -3.5 0z' transform='rotate(35 11.59 11.42)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.59 17.17V8.92' stroke-width='1.4' transform='rotate(35 11.59 11.42)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.84 14.92V4.17a1.75 1.75 0 0 1 3.5 0V14.92a3.5 3.5 0 1 1 -3.5 0z' transform='rotate(35 11.59 11.42)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.34 5.92h2.25M15.34 9.42h1.5' transform='rotate(35 11.59 11.42)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.84 14.92V4.17a1.75 1.75 0 0 1 3.5 0V14.92a3.5 3.5 0 1 1 -3.5 0z' transform='rotate(35 11.59 11.42)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.84 14.92V4.17a1.75 1.75 0 0 1 3.5 0V14.92a3.5 3.5 0 1 1 -3.5 0z' transform='rotate(35 11.59 11.42)'/><path d='M11.59 17.67V10.42' transform='rotate(35 11.59 11.42)'/><path d='M15.34 5.92h2.25M15.34 9.42h1.5' transform='rotate(35 11.59 11.42)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
