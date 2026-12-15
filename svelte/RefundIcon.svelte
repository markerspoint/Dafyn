<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.16 6.53a2.28 2.28 0 0 1 2.28 -2.28h9.12A2.28 2.28 0 0 1 18.84 6.53v13.22l-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.74 14.28v-0.68a2.51 2.51 0 0 0 -2.51 -2.51H9.04M10.86 9.04 8.81 11.09l2.05 2.05'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.16 6.53a2.28 2.28 0 0 1 2.28 -2.28h9.12A2.28 2.28 0 0 1 18.84 6.53v13.22l-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.74 14.28v-0.68a2.51 2.51 0 0 0 -2.51 -2.51H9.04M10.86 9.04 8.81 11.09l2.05 2.05'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.16 6.53a2.28 2.28 0 0 1 2.28 -2.28h9.12A2.28 2.28 0 0 1 18.84 6.53v13.22l-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.16 6.53a2.28 2.28 0 0 1 2.28 -2.28h9.12A2.28 2.28 0 0 1 18.84 6.53v13.22l-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.16 6.53a2.28 2.28 0 0 1 2.28 -2.28h9.12A2.28 2.28 0 0 1 18.84 6.53v13.22l-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37-2.28 -1.37-2.28 1.37z'/><path d='M14.74 14.28v-0.68a2.51 2.51 0 0 0 -2.51 -2.51H9.04M10.86 9.04 8.81 11.09l2.05 2.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
