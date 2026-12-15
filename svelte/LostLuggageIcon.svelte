<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.67' width='15.5' height='11.85' rx='3.19'/><path d='M9.26 7.67V6.3a1.82 1.82 0 0 1 1.82 -1.82h1.82a1.82 1.82 0 0 1 1.82 1.82v1.37'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.4 11.54a1.73 1.73 0 1 1 2.51 1.55c-0.55 0.27 -0.91 0.73 -0.91 1.32'/><circle cx='12' cy='17.01' r='0.46' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='7.67' width='15.5' height='11.85' rx='3.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 11.54a1.73 1.73 0 1 1 2.51 1.55c-0.55 0.27 -0.91 0.73 -0.91 1.32'/><circle cx='12' cy='17.01' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.67' width='15.5' height='11.85' rx='3.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.26 7.67V6.3a1.82 1.82 0 0 1 1.82 -1.82h1.82a1.82 1.82 0 0 1 1.82 1.82v1.37'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.67' width='15.5' height='11.85' rx='3.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.67' width='15.5' height='11.85' rx='3.19'/><path d='M9.26 7.67V6.3a1.82 1.82 0 0 1 1.82 -1.82h1.82a1.82 1.82 0 0 1 1.82 1.82v1.37'/><path d='M10.4 11.54a1.73 1.73 0 1 1 2.51 1.55c-0.55 0.27 -0.91 0.73 -0.91 1.32'/><circle cx='12' cy='17.01' r='0.46' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
