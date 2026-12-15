<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.35v-0.23A5.51 5.51 0 0 1 9.01 13.61H11.31'/><path d='M17.05 12.23l3.45 1.29v2.62a4.14 4.14 0 0 1 -3.45 4.14 4.14 4.14 0 0 1 -3.45 -4.14v-2.62z'/><path d='M15.68 16.13l0.92 0.92 1.84 -2.07'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.77 12.46v8.27' stroke-width='1.6'/><path d='M15.68 16.13l0.92 0.92 1.84 -2.07' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.12A5.51 5.51 0 0 1 9.01 13.61H12.69v5.74H3.5z'/><path d='M17.05 12.23l3.45 1.29v2.62a4.14 4.14 0 0 1 -3.45 4.14 4.14 4.14 0 0 1 -3.45 -4.14v-2.62z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.12A5.51 5.51 0 0 1 9.01 13.61H12.69v5.74H3.5z'/><path d='M17.05 12.23l3.45 1.29v2.62a4.14 4.14 0 0 1 -3.45 4.14 4.14 4.14 0 0 1 -3.45 -4.14v-2.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.4' r='3.68'/><path d='M3.5 19.35v-0.23A5.51 5.51 0 0 1 9.01 13.61H11.31'/><path d='M17.05 12.23l3.45 1.29v2.62a4.14 4.14 0 0 1 -3.45 4.14 4.14 4.14 0 0 1 -3.45 -4.14v-2.62z'/><path d='M15.68 16.13l0.92 0.92 1.84 -2.07'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
