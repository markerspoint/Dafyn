<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.58 10.18C8.35 8.58 9.72 7.44 11.32 7.44 13.37 7.44 14.74 8.81 14.74 10.63c0 2.96 -2.74 5.01 -6.15 6.15M8.58 10.18h0.01M17.24 9.04h0.01M17.24 12.23h0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.58 10.18C8.35 8.58 9.72 7.44 11.32 7.44 13.37 7.44 14.74 8.81 14.74 10.63c0 2.96 -2.74 5.01 -6.15 6.15M8.58 10.18h0.01M17.24 9.04h0.01M17.24 12.23h0.01' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/><path d='M8.58 10.18C8.35 8.58 9.72 7.44 11.32 7.44 13.37 7.44 14.74 8.81 14.74 10.63c0 2.96 -2.74 5.01 -6.15 6.15M8.58 10.18h0.01M17.24 9.04h0.01M17.24 12.23h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
