<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.9A3.19 3.19 0 0 1 7.44 4.71h6.38a3.19 3.19 0 0 1 3.19 3.19V9.26h1.37a1.37 1.37 0 0 1 1.37 1.37v6.15A2.51 2.51 0 0 1 17.24 19.29H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/><path d='M17.01 9.26v7.75'/><rect x='7.44' y='7.9' width='6.38' height='2.74' rx='0.91'/><path d='M7.44 13.82h6.38M7.44 16.33h3.65'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.01 9.26v7.75' stroke-width='1.6'/><rect x='7.44' y='7.9' width='6.38' height='2.74' rx='0.91' fill='black'/><path d='M7.44 13.82h6.38M7.44 16.33h3.65'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.9A3.19 3.19 0 0 1 7.44 4.71h6.38a3.19 3.19 0 0 1 3.19 3.19V9.26h1.37a1.37 1.37 0 0 1 1.37 1.37v6.15A2.51 2.51 0 0 1 17.24 19.29H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 7.9A3.19 3.19 0 0 1 7.44 4.71h6.38a3.19 3.19 0 0 1 3.19 3.19V9.26h1.37a1.37 1.37 0 0 1 1.37 1.37v6.15A2.51 2.51 0 0 1 17.24 19.29H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.9A3.19 3.19 0 0 1 7.44 4.71h6.38a3.19 3.19 0 0 1 3.19 3.19V9.26h1.37a1.37 1.37 0 0 1 1.37 1.37v6.15A2.51 2.51 0 0 1 17.24 19.29H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/><path d='M17.01 9.26v7.75'/><rect x='7.44' y='7.9' width='6.38' height='2.74' rx='0.91'/><path d='M7.44 13.82h6.38M7.44 16.33h3.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
