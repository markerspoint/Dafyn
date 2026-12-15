<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75c2.5-2.25 5.75-3.5 9.25-3.5s6.75 1.25 9.25 3.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-13.5a2.5 2.5 0 0 1-2.5-2.5z'/><path d='M3 13.75c2.5-1.75 5.5-2.5 9-2.5s6.5.75 9 2.5'/><path d='M9.25 20.5v-2.25a2.75 2.75 0 0 1 5.5 0v2.25'/><path d='M12 8.25V3.5l3 1.25-3 1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13.75c2.5-1.75 5.5-2.5 9-2.5s6.5.75 9 2.5' stroke-width='1.5'/><path d='M9.25 20.5v-2.25a2.75 2.75 0 0 1 5.5 0v2.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75c2.5-2.25 5.75-3.5 9.25-3.5s6.75 1.25 9.25 3.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-13.5a2.5 2.5 0 0 1-2.5-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25V3.5l3 1.25-3 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 11.75c2.5-2.25 5.75-3.5 9.25-3.5s6.75 1.25 9.25 3.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-13.5a2.5 2.5 0 0 1-2.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75c2.5-2.25 5.75-3.5 9.25-3.5s6.75 1.25 9.25 3.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-13.5a2.5 2.5 0 0 1-2.5-2.5z'/><path d='M3 13.75c2.5-1.75 5.5-2.5 9-2.5s6.5.75 9 2.5'/><path d='M9.25 20.5v-2.25a2.75 2.75 0 0 1 5.5 0v2.25'/><path d='M12 8.25V3.5l3 1.25-3 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
