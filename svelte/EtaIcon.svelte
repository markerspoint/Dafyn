<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.27 13.21A6.89 6.89 0 1 1 11.19 6.64'/><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2z'/><circle cx='16.59' cy='7.52' r='1.01'/><path d='M10.39 10.27v3.22l2.07 1.38'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2z' stroke-width='3.5' fill='black'/><path d='M10.39 10.27v3.22l2.07 1.38'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.39' cy='13.49' r='6.89'/><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2zM16.59 5.59a1.93 1.93 0 1 0 0 3.86 1.93 1.93 0 1 0 0 -3.86z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.39' cy='13.49' r='6.89'/><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.27 13.21A6.89 6.89 0 1 1 11.19 6.64'/><path d='M16.59 13.72s-3.9 -3.31 -3.9 -6.2a3.9 3.9 0 0 1 7.81 0c0 2.89 -3.9 6.2 -3.9 6.2z'/><circle cx='16.59' cy='7.52' r='1.01'/><path d='M10.39 10.27v3.22l2.07 1.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
