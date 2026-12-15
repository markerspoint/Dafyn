<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='16.06' height='12.75' rx='5.19'/><circle cx='6.57' cy='19.32' r='1.18' fill='currentColor'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.11 8.46a1.89 1.89 0 1 1 2.6 1.75c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.47'/><circle cx='12' cy='13.65' r='1.04' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.97' y='3.5' width='16.06' height='12.75' rx='5.19'/><circle cx='6.57' cy='19.32' r='1.18'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 8.46a1.89 1.89 0 1 1 2.6 1.75c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.47' stroke-width='1.8'/><circle cx='12' cy='13.65' r='0.94' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='16.06' height='12.75' rx='5.19'/><circle cx='6.57' cy='19.32' r='1.18'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.97' y='3.5' width='16.06' height='12.75' rx='5.19'/><circle cx='6.57' cy='19.32' r='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='16.06' height='12.75' rx='5.19'/><circle cx='6.57' cy='19.32' r='1.18' fill='currentColor'/><path d='M10.11 8.46a1.89 1.89 0 1 1 2.6 1.75c-0.47 0.24 -0.71 0.57 -0.71 1.09v0.47'/><circle cx='12' cy='13.65' r='1.04' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
