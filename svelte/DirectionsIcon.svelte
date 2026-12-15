<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.43 4.14a2.25 2.25 0 0 1 3.14 0l6.29 6.29a2.25 2.25 0 0 1 0 3.14l-6.29 6.29a2.25 2.25 0 0 1 -3.14 0l-6.29 -6.29a2.25 2.25 0 0 1 0 -3.14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.75 14.69v-2.02a1.8 1.8 0 0 1 1.8 -1.8h3.37M13.12 9.08l1.8 1.8-1.8 1.8'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.43 4.14a2.25 2.25 0 0 1 3.14 0l6.29 6.29a2.25 2.25 0 0 1 0 3.14l-6.29 6.29a2.25 2.25 0 0 1 -3.14 0l-6.29 -6.29a2.25 2.25 0 0 1 0 -3.14z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 14.69v-2.02a1.8 1.8 0 0 1 1.8 -1.8h3.37M13.12 9.08l1.8 1.8-1.8 1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.43 4.14a2.25 2.25 0 0 1 3.14 0l6.29 6.29a2.25 2.25 0 0 1 0 3.14l-6.29 6.29a2.25 2.25 0 0 1 -3.14 0l-6.29 -6.29a2.25 2.25 0 0 1 0 -3.14z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.43 4.14a2.25 2.25 0 0 1 3.14 0l6.29 6.29a2.25 2.25 0 0 1 0 3.14l-6.29 6.29a2.25 2.25 0 0 1 -3.14 0l-6.29 -6.29a2.25 2.25 0 0 1 0 -3.14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.43 4.14a2.25 2.25 0 0 1 3.14 0l6.29 6.29a2.25 2.25 0 0 1 0 3.14l-6.29 6.29a2.25 2.25 0 0 1 -3.14 0l-6.29 -6.29a2.25 2.25 0 0 1 0 -3.14z'/><path d='M9.75 14.69v-2.02a1.8 1.8 0 0 1 1.8 -1.8h3.37M13.12 9.08l1.8 1.8-1.8 1.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
