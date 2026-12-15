<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 14.04V5.66a2.15 2.15 0 0 1 4.31 0V14.04a3.59 3.59 0 1 1 -4.31 0z'/><path d='M15.35 5.89h2.63M15.35 9.25h2.63M15.35 12.6h1.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.6 16.91V9.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.45 14.04V5.66a2.15 2.15 0 0 1 4.31 0V14.04a3.59 3.59 0 1 1 -4.31 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.6 16.91V9.25'/><circle cx='9.6' cy='16.91' r='1.44' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 14.04V5.66a2.15 2.15 0 0 1 4.31 0V14.04a3.59 3.59 0 1 1 -4.31 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.35 5.89h2.63M15.35 9.25h2.63M15.35 12.6h1.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.45 14.04V5.66a2.15 2.15 0 0 1 4.31 0V14.04a3.59 3.59 0 1 1 -4.31 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 14.04V5.66a2.15 2.15 0 0 1 4.31 0V14.04a3.59 3.59 0 1 1 -4.31 0z'/><path d='M9.6 16.91V9.25'/><path d='M15.35 5.89h2.63M15.35 9.25h2.63M15.35 12.6h1.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
