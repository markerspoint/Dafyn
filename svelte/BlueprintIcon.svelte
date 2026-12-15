<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.68' width='3.87' height='12.7' rx='1.94'/><path d='M8.13 7.26h9.47a2.15 2.15 0 0 1 2.15 2.15v7.75a2.15 2.15 0 0 1 -2.15 2.15H6.19A1.94 1.94 0 0 1 4.25 17.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M13.72 10.71h3.01v5.17h-5.6v-2.58'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.68' width='3.87' height='12.7' rx='1.94'/><path d='M8.13 7.26h9.47a2.15 2.15 0 0 1 2.15 2.15v7.75a2.15 2.15 0 0 1 -2.15 2.15H6.19A1.94 1.94 0 0 1 4.25 17.38V9.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.72 10.71h3.01v5.17h-5.6v-2.58' stroke-width='1.6'/><path d='M8.13 8.13v8.61' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.68' width='3.87' height='12.7' rx='1.94'/><path d='M8.13 7.26h9.47a2.15 2.15 0 0 1 2.15 2.15v7.75a2.15 2.15 0 0 1 -2.15 2.15H6.19A1.94 1.94 0 0 1 4.25 17.38V9.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.68' width='3.87' height='12.7' rx='1.94'/><path d='M8.13 7.26h9.47a2.15 2.15 0 0 1 2.15 2.15v7.75a2.15 2.15 0 0 1 -2.15 2.15H6.19A1.94 1.94 0 0 1 4.25 17.38V9.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.68' width='3.87' height='12.7' rx='1.94'/><path d='M8.13 7.26h9.47a2.15 2.15 0 0 1 2.15 2.15v7.75a2.15 2.15 0 0 1 -2.15 2.15H6.19A1.94 1.94 0 0 1 4.25 17.38'/><path d='M13.72 10.71h3.01v5.17h-5.6v-2.58'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
