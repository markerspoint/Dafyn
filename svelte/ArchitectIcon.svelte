<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.58v-0.23A5.51 5.51 0 0 1 9.01 13.84H11.31'/><path d='M13.84 20.04h6.2a0.46 0.46 0 0 0 0.46 -0.46v-6.2a0.46 0.46 0 0 0 -0.78 -0.32l-6.2 6.2a0.46 0.46 0 0 0 0.32 0.78z'/><path d='M16.82 18.2h1.84v-1.84z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><path d='M13.84 20.04h6.2a0.46 0.46 0 0 0 0.46 -0.46v-6.2a0.46 0.46 0 0 0 -0.78 -0.32l-6.2 6.2a0.46 0.46 0 0 0 0.32 0.78z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 20.04l7.81 -7.81' stroke-width='1.6'/><path d='M16.82 18.2h1.84v-1.84z' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><path d='M13.84 20.04h6.2a0.46 0.46 0 0 0 0.46 -0.46v-6.2a0.46 0.46 0 0 0 -0.78 -0.32l-6.2 6.2a0.46 0.46 0 0 0 0.32 0.78z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><path d='M13.84 20.04h6.2a0.46 0.46 0 0 0 0.46 -0.46v-6.2a0.46 0.46 0 0 0 -0.78 -0.32l-6.2 6.2a0.46 0.46 0 0 0 0.32 0.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.58v-0.23A5.51 5.51 0 0 1 9.01 13.84H11.31'/><path d='M13.84 20.04h6.2a0.46 0.46 0 0 0 0.46 -0.46v-6.2a0.46 0.46 0 0 0 -0.78 -0.32l-6.2 6.2a0.46 0.46 0 0 0 0.32 0.78z'/><path d='M16.82 18.2h1.84v-1.84z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
