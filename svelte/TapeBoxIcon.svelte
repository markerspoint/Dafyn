<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 11.06V6.81a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v7.08a2.83 2.83 0 0 0 2.83 2.83h5.19'/><circle cx='16.49' cy='16.02' r='4.01'/><circle cx='16.49' cy='16.02' r='1.18'/><path d='M10.11 3.97v3.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.97' width='13.22' height='12.75' rx='2.83'/><circle cx='16.49' cy='16.02' r='4.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.49' cy='16.02' r='5.67' stroke-width='1.5'/><circle cx='16.49' cy='16.02' r='1.18' fill='black'/><path d='M10.11 4.45v2.83' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='13.22' height='12.75' rx='2.83'/><circle cx='16.49' cy='16.02' r='4.01'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.97' width='13.22' height='12.75' rx='2.83'/><circle cx='16.49' cy='16.02' r='4.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 11.06V6.81a2.83 2.83 0 0 0 -2.83 -2.83H6.33a2.83 2.83 0 0 0 -2.83 2.83v7.08a2.83 2.83 0 0 0 2.83 2.83h5.19'/><circle cx='16.49' cy='16.02' r='4.01'/><circle cx='16.49' cy='16.02' r='1.18'/><path d='M10.11 3.97v3.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
