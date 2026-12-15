<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.15 5.01h2.79a4.66 4.66 0 0 1 4.66 4.66v4.89h3.96a0.93 0.93 0 0 1 0.93 0.93v3.49H8.15a4.66 4.66 0 0 1 -4.66 -4.66v-4.66a4.66 4.66 0 0 1 4.66 -4.66z'/><path d='M17.93 14.56v1.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='9.55' cy='12' r='2.33'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.15 5.01h2.79a4.66 4.66 0 0 1 4.66 4.66v4.89h3.96a0.93 0.93 0 0 1 0.93 0.93v3.49H8.15a4.66 4.66 0 0 1 -4.66 -4.66v-4.66a4.66 4.66 0 0 1 4.66 -4.66z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.55' cy='12' r='2.33'/><path d='M17.93 14.09v2.1' stroke-width='1.5'/><path d='M15.61 15.26v3.73' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.15 5.01h2.79a4.66 4.66 0 0 1 4.66 4.66v4.89h3.96a0.93 0.93 0 0 1 0.93 0.93v3.49H8.15a4.66 4.66 0 0 1 -4.66 -4.66v-4.66a4.66 4.66 0 0 1 4.66 -4.66z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.15 5.01h2.79a4.66 4.66 0 0 1 4.66 4.66v4.89h3.96a0.93 0.93 0 0 1 0.93 0.93v3.49H8.15a4.66 4.66 0 0 1 -4.66 -4.66v-4.66a4.66 4.66 0 0 1 4.66 -4.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.15 5.01h2.79a4.66 4.66 0 0 1 4.66 4.66v4.89h3.96a0.93 0.93 0 0 1 0.93 0.93v3.49H8.15a4.66 4.66 0 0 1 -4.66 -4.66v-4.66a4.66 4.66 0 0 1 4.66 -4.66z'/><circle cx='9.55' cy='12' r='2.33'/><path d='M17.93 14.56v1.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
