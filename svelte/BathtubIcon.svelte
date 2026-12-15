<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.36h15.5v1.72a5.17 5.17 0 0 1 -5.17 5.17H9.42a5.17 5.17 0 0 1 -5.17 -5.17z'/><path d='M6.4 11.36V6.84a2.15 2.15 0 0 1 4.09 -0.95'/><path d='M7.69 18.25l-0.65 1.08M16.31 18.25l0.65 1.08'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.69 14.16h8.61'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 11.36h15.5v1.72a5.17 5.17 0 0 1 -5.17 5.17H9.42a5.17 5.17 0 0 1 -5.17 -5.17z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.69 14.16h8.61' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.36h15.5v1.72a5.17 5.17 0 0 1 -5.17 5.17H9.42a5.17 5.17 0 0 1 -5.17 -5.17z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 11.36V6.84a2.15 2.15 0 0 1 4.09 -0.95'/><path d='M7.69 18.25l-0.65 1.08M16.31 18.25l0.65 1.08'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 11.36h15.5v1.72a5.17 5.17 0 0 1 -5.17 5.17H9.42a5.17 5.17 0 0 1 -5.17 -5.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.36h15.5v1.72a5.17 5.17 0 0 1 -5.17 5.17H9.42a5.17 5.17 0 0 1 -5.17 -5.17z'/><path d='M6.4 11.36V6.84a2.15 2.15 0 0 1 4.09 -0.95'/><path d='M7.69 18.25l-0.65 1.08M16.31 18.25l0.65 1.08'/><path d='M7.69 14.16h8.61'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
