<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.01' r='5.51'/><path d='M4.82 20.5v-0.72A3.59 3.59 0 0 1 8.41 16.19h7.18a3.59 3.59 0 0 1 3.59 3.59v0.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='8.41' y='6.85' width='7.18' height='4.55' rx='2.27'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='9.01' r='5.51'/><path d='M4.82 20.5v-0.72A3.59 3.59 0 0 1 8.41 16.19h7.18a3.59 3.59 0 0 1 3.59 3.59v0.72z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.41' y='6.85' width='7.18' height='4.55' rx='2.27' fill='black'/><path d='M3.86 15.47h16.28' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.01' r='5.51'/><path d='M4.82 20.5v-0.72A3.59 3.59 0 0 1 8.41 16.19h7.18a3.59 3.59 0 0 1 3.59 3.59v0.72z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.01' r='5.51'/><path d='M4.82 20.5v-0.72A3.59 3.59 0 0 1 8.41 16.19h7.18a3.59 3.59 0 0 1 3.59 3.59v0.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.01' r='5.51'/><path d='M4.82 20.5v-0.72A3.59 3.59 0 0 1 8.41 16.19h7.18a3.59 3.59 0 0 1 3.59 3.59v0.72z'/><rect x='8.41' y='6.85' width='7.18' height='4.55' rx='2.27'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
