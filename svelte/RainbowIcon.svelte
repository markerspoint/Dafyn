<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.44v-4.37a8.5 8.5 0 0 1 17 0V18.44'/><path d='M9.33 18.44v-4.37a2.67 2.67 0 0 1 5.34 0V18.44'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.41 18.44v-4.37a5.59 5.59 0 0 1 11.17 0V18.44'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18.44v-4.37a8.5 8.5 0 0 1 17 0V18.44h-5.83v-4.37a2.67 2.67 0 0 0 -5.34 0V18.44z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 18.44v-4.37a5.59 5.59 0 0 1 11.17 0V18.44' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.44v-4.37a8.5 8.5 0 0 1 17 0V18.44h-5.83v-4.37a2.67 2.67 0 0 0 -5.34 0V18.44z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.44v-4.37a8.5 8.5 0 0 1 17 0V18.44h-5.83v-4.37a2.67 2.67 0 0 0 -5.34 0V18.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.44v-4.37a8.5 8.5 0 0 1 17 0V18.44'/><path d='M6.41 18.44v-4.37a5.59 5.59 0 0 1 11.17 0V18.44'/><path d='M9.33 18.44v-4.37a2.67 2.67 0 0 1 5.34 0V18.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
