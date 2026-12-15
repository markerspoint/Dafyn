<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='4.25' width='14.21' height='3.44' rx='1.72'/><rect x='4.9' y='16.31' width='14.21' height='3.44' rx='1.72'/><path d='M6.83 7.69v8.61M17.17 7.69v8.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.85 10.71h4.31M9.85 13.29h4.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.9' y='4.25' width='14.21' height='3.44' rx='1.72'/><rect x='6.83' y='5.97' width='10.33' height='12.06' rx='0.86'/><rect x='4.9' y='16.31' width='14.21' height='3.44' rx='1.72'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.83 7.69h10.33M6.83 16.31h10.33' stroke-width='1.5'/><path d='M9.85 10.71h4.31M9.85 13.29h4.31'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='4.25' width='14.21' height='3.44' rx='1.72'/><rect x='6.83' y='5.97' width='10.33' height='12.06' rx='0.86'/><rect x='4.9' y='16.31' width='14.21' height='3.44' rx='1.72'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.9' y='4.25' width='14.21' height='3.44' rx='1.72'/><rect x='6.83' y='5.97' width='10.33' height='12.06' rx='0.86'/><rect x='4.9' y='16.31' width='14.21' height='3.44' rx='1.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='4.25' width='14.21' height='3.44' rx='1.72'/><rect x='4.9' y='16.31' width='14.21' height='3.44' rx='1.72'/><path d='M6.83 7.69v8.61M17.17 7.69v8.61'/><path d='M9.85 10.71h4.31M9.85 13.29h4.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
