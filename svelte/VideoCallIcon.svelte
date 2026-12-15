<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.41' width='12.11' height='11.18' rx='3.49'/><path d='M15.61 10.6l3.68 -2.28c0.56 -0.35 1.21 0.05 1.21 0.7v5.96c0 0.65 -0.65 1.05 -1.21 0.7l-3.68 -2.28z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='6.41' width='12.11' height='11.18' rx='3.49'/><path d='M15.61 10.6l3.68 -2.28c0.56 -0.35 1.21 0.05 1.21 0.7v5.96c0 0.65 -0.65 1.05 -1.21 0.7l-3.68 -2.28z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.61 9.9v4.19' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.41' width='12.11' height='11.18' rx='3.49'/><path d='M15.61 10.6l3.68 -2.28c0.56 -0.35 1.21 0.05 1.21 0.7v5.96c0 0.65 -0.65 1.05 -1.21 0.7l-3.68 -2.28z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.41' width='12.11' height='11.18' rx='3.49'/><path d='M15.61 10.6l3.68 -2.28c0.56 -0.35 1.21 0.05 1.21 0.7v5.96c0 0.65 -0.65 1.05 -1.21 0.7l-3.68 -2.28z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.41' width='12.11' height='11.18' rx='3.49'/><path d='M15.61 10.6l3.68 -2.28c0.56 -0.35 1.21 0.05 1.21 0.7v5.96c0 0.65 -0.65 1.05 -1.21 0.7l-3.68 -2.28z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
