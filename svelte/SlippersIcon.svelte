<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 13.84c0 -4.59 3.22 -7.35 7.12 -7.35 3.45 0 5.74 2.99 5.74 7.35z'/><rect x='3.5' y='13.84' width='17' height='3.68' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.31 10.39c1.38 -1.15 3.45 -1.15 4.82 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.64 13.84c0 -4.59 3.22 -7.35 7.12 -7.35 3.45 0 5.74 2.99 5.74 7.35z'/><rect x='3.5' y='13.84' width='17' height='3.68' rx='1.84'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.81 13.84h18.38' stroke-width='1.5'/><path d='M11.31 10.39c1.38 -1.15 3.45 -1.15 4.82 0' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 13.84c0 -4.59 3.22 -7.35 7.12 -7.35 3.45 0 5.74 2.99 5.74 7.35z'/><rect x='3.5' y='13.84' width='17' height='3.68' rx='1.84'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.64 13.84c0 -4.59 3.22 -7.35 7.12 -7.35 3.45 0 5.74 2.99 5.74 7.35z'/><rect x='3.5' y='13.84' width='17' height='3.68' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 13.84c0 -4.59 3.22 -7.35 7.12 -7.35 3.45 0 5.74 2.99 5.74 7.35z'/><rect x='3.5' y='13.84' width='17' height='3.68' rx='1.84'/><path d='M11.31 10.39c1.38 -1.15 3.45 -1.15 4.82 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
