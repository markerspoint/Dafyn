<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.08 3.5h3.83v4.31c0 0.72 0.38 1.34 0.96 1.77a4.79 4.79 0 0 1 2.15 3.97V18.11a2.39 2.39 0 0 1 -2.39 2.39h-5.27A2.39 2.39 0 0 1 6.97 18.11v-4.55A4.79 4.79 0 0 1 9.13 9.58c0.57 -0.43 0.96 -1.05 0.96 -1.77z'/><path d='M7.21 13.8h9.58M7.21 17.15h9.58'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.08 3.5h3.83v4.31c0 0.72 0.38 1.34 0.96 1.77a4.79 4.79 0 0 1 2.15 3.97V18.11a2.39 2.39 0 0 1 -2.39 2.39h-5.27A2.39 2.39 0 0 1 6.97 18.11v-4.55A4.79 4.79 0 0 1 9.13 9.58c0.57 -0.43 0.96 -1.05 0.96 -1.77z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 13.8h11.49M6.25 17.15h11.49' stroke-width='1.5'/><path d='M10.08 5.9h3.83' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.08 3.5h3.83v4.31c0 0.72 0.38 1.34 0.96 1.77a4.79 4.79 0 0 1 2.15 3.97V18.11a2.39 2.39 0 0 1 -2.39 2.39h-5.27A2.39 2.39 0 0 1 6.97 18.11v-4.55A4.79 4.79 0 0 1 9.13 9.58c0.57 -0.43 0.96 -1.05 0.96 -1.77z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.08 3.5h3.83v4.31c0 0.72 0.38 1.34 0.96 1.77a4.79 4.79 0 0 1 2.15 3.97V18.11a2.39 2.39 0 0 1 -2.39 2.39h-5.27A2.39 2.39 0 0 1 6.97 18.11v-4.55A4.79 4.79 0 0 1 9.13 9.58c0.57 -0.43 0.96 -1.05 0.96 -1.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.08 3.5h3.83v4.31c0 0.72 0.38 1.34 0.96 1.77a4.79 4.79 0 0 1 2.15 3.97V18.11a2.39 2.39 0 0 1 -2.39 2.39h-5.27A2.39 2.39 0 0 1 6.97 18.11v-4.55A4.79 4.79 0 0 1 9.13 9.58c0.57 -0.43 0.96 -1.05 0.96 -1.77z'/><path d='M7.21 13.8h9.58M7.21 17.15h9.58'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
