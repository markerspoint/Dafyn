<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.7' y='6.7' width='10.61' height='10.61' rx='2.45'/><path d='M9.96 4.25v2.45M14.04 4.25v2.45M9.96 17.3v2.45M14.04 17.3v2.45M4.25 9.96h2.45M4.25 14.04h2.45M17.3 9.96h2.45M17.3 14.04h2.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='9.96' y='9.96' width='4.08' height='4.08' rx='1.02'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.7' y='6.7' width='10.61' height='10.61' rx='2.45'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.96' y='9.96' width='4.08' height='4.08' rx='1.02'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.7' y='6.7' width='10.61' height='10.61' rx='2.45'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.96 4.25v2.45M14.04 4.25v2.45M9.96 17.3v2.45M14.04 17.3v2.45M4.25 9.96h2.45M4.25 14.04h2.45M17.3 9.96h2.45M17.3 14.04h2.45'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.7' y='6.7' width='10.61' height='10.61' rx='2.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.7' y='6.7' width='10.61' height='10.61' rx='2.45'/><path d='M9.96 4.25v2.45M14.04 4.25v2.45M9.96 17.3v2.45M14.04 17.3v2.45M4.25 9.96h2.45M4.25 14.04h2.45M17.3 9.96h2.45M17.3 14.04h2.45'/><rect x='9.96' y='9.96' width='4.08' height='4.08' rx='1.02'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
