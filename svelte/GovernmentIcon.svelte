<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 10.11a4.72 4.72 0 0 1 9.44 0z'/><rect x='3.97' y='10.11' width='16.06' height='2.6' rx='1.18'/><path d='M6.81 13.89v3.31M10.35 13.89v3.31M13.65 13.89v3.31M17.19 13.89v3.31'/><rect x='3.5' y='17.9' width='17' height='2.6' rx='1.18'/><path d='M12 5.39V3.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.28 10.11a4.72 4.72 0 0 1 9.44 0z'/><rect x='3.97' y='10.11' width='16.06' height='2.6' rx='1.18'/><rect x='3.5' y='17.9' width='17' height='2.6' rx='1.18'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 10.11h14.17' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 10.11a4.72 4.72 0 0 1 9.44 0z'/><rect x='3.97' y='10.11' width='16.06' height='2.6' rx='1.18'/><rect x='3.5' y='17.9' width='17' height='2.6' rx='1.18'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 13.89v3.31M10.35 13.89v3.31M13.65 13.89v3.31M17.19 13.89v3.31'/><path d='M12 5.39V3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.28 10.11a4.72 4.72 0 0 1 9.44 0z'/><rect x='3.97' y='10.11' width='16.06' height='2.6' rx='1.18'/><rect x='3.5' y='17.9' width='17' height='2.6' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 10.11a4.72 4.72 0 0 1 9.44 0z'/><rect x='3.97' y='10.11' width='16.06' height='2.6' rx='1.18'/><path d='M6.81 13.89v3.31M10.35 13.89v3.31M13.65 13.89v3.31M17.19 13.89v3.31'/><rect x='3.5' y='17.9' width='17' height='2.6' rx='1.18'/><path d='M12 5.39V3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
