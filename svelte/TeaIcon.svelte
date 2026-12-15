<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5h10a1.5 1.5 0 0 1 1.5 1.5v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3A1.5 1.5 0 0 1 7 9.5z'/><path d='M8.5 9.5a3.5 3.5 0 0 1 7 0z'/><circle cx='12' cy='4.5' r='1'/><path d='M5.5 15.5C3.5 15 2.75 13 2.75 10.5'/><path d='M18.5 11.5h.25a2.75 2.75 0 0 1 0 5.5H18.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 9.5h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5h10a1.5 1.5 0 0 1 1.5 1.5v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3A1.5 1.5 0 0 1 7 9.5z'/><path d='M8.5 9.5a3.5 3.5 0 0 1 7 0z'/><circle cx='12' cy='4.5' r='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 15.5C3.5 15 2.75 13 2.75 10.5'/><path d='M18.5 11.5h.25a2.75 2.75 0 0 1 0 5.5H18.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 9.5h10a1.5 1.5 0 0 1 1.5 1.5v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3A1.5 1.5 0 0 1 7 9.5z'/><path d='M8.5 9.5a3.5 3.5 0 0 1 7 0z'/><circle cx='12' cy='4.5' r='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9.5h10a1.5 1.5 0 0 1 1.5 1.5v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3A1.5 1.5 0 0 1 7 9.5z'/><path d='M8.5 9.5a3.5 3.5 0 0 1 7 0z'/><circle cx='12' cy='4.5' r='1'/><path d='M5.5 15.5C3.5 15 2.75 13 2.75 10.5'/><path d='M18.5 11.5h.25a2.75 2.75 0 0 1 0 5.5H18.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
