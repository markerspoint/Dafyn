<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.25a6.25 6.5 0 0 1 12.5 0v3.25a3 3 0 0 1-3 3h-6.5a3 3 0 0 1-3-3z'/><path d='M16 15.25h5.5v2.5a2.75 2.75 0 0 1-2.75 2.75 2.75 2.75 0 0 1-2.75-2.75z'/><path d='M9 7.75V5.75'/><path d='M15.1 13.25 17.75 10h1.25'/><path d='M3.4 11.5h11.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2 11.5h14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.25a6.25 6.5 0 0 1 12.5 0v3.25a3 3 0 0 1-3 3h-6.5a3 3 0 0 1-3-3z'/><path d='M16 15.25h5.5v2.5a2.75 2.75 0 0 1-2.75 2.75 2.75 2.75 0 0 1-2.75-2.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7.75V5.75'/><path d='M15.1 13.25 17.75 10h1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 14.25a6.25 6.5 0 0 1 12.5 0v3.25a3 3 0 0 1-3 3h-6.5a3 3 0 0 1-3-3z'/><path d='M16 15.25h5.5v2.5a2.75 2.75 0 0 1-2.75 2.75 2.75 2.75 0 0 1-2.75-2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.25a6.25 6.5 0 0 1 12.5 0v3.25a3 3 0 0 1-3 3h-6.5a3 3 0 0 1-3-3z'/><path d='M16 15.25h5.5v2.5a2.75 2.75 0 0 1-2.75 2.75 2.75 2.75 0 0 1-2.75-2.75z'/><path d='M9 7.75V5.75'/><path d='M15.1 13.25 17.75 10h1.25'/><path d='M3.4 11.5h11.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
