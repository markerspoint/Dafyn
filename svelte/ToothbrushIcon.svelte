<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14.25h15.5a2 2 0 0 1 2 2v.25a1.5 1.5 0 0 1-1.5 1.5H3.75a1.875 1.875 0 0 1 0-3.75z' transform='rotate(-35 12 12)'/><path d='M13.75 13V9.75a1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0V13z' transform='rotate(-35 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 10v3M18.75 10v3' transform='rotate(-35 12 12)' stroke-width='1.4'/><path d='M13 13.6h9' transform='rotate(-35 12 12)' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14.25h15.5a2 2 0 0 1 2 2v.25a1.5 1.5 0 0 1-1.5 1.5H3.75a1.875 1.875 0 0 1 0-3.75z' transform='rotate(-35 12 12)'/><path d='M13.75 13V9.75a1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0V13z' transform='rotate(-35 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 14.25h15.5a2 2 0 0 1 2 2v.25a1.5 1.5 0 0 1-1.5 1.5H3.75a1.875 1.875 0 0 1 0-3.75z' transform='rotate(-35 12 12)'/><path d='M13.75 13V9.75a1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0V13z' transform='rotate(-35 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 14.25h15.5a2 2 0 0 1 2 2v.25a1.5 1.5 0 0 1-1.5 1.5H3.75a1.875 1.875 0 0 1 0-3.75z' transform='rotate(-35 12 12)'/><path d='M13.75 13V9.75a1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0V13z' transform='rotate(-35 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
