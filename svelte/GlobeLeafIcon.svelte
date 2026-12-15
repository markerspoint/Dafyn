<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='13.42' r='7.08'/><ellipse cx='10.58' cy='13.42' rx='3.07' ry='7.08'/><path d='M3.5 13.42h14.17'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.58' cy='13.42' r='7.08'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10.58' cy='13.42' rx='3.07' ry='7.08' stroke-width='1.6'/><path d='M3.5 13.42h14.17' stroke-width='1.6'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='13.42' r='7.08'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.58' cy='13.42' r='7.08'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='13.42' r='7.08'/><ellipse cx='10.58' cy='13.42' rx='3.07' ry='7.08'/><path d='M3.5 13.42h14.17'/><path d='M15.31 8.69c0 -3.31 1.89 -5.19 5.19 -5.19 0 3.31 -1.89 5.19 -5.19 5.19z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
