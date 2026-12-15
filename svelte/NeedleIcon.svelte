<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.27 1.17a2 2 0 0 1 2 2V14.42l-2 7-2 -7V3.17a2 2 0 0 1 2 -2z' transform='rotate(45 11.27 11.42)'/><path d='M11.27 3.17v3.5' transform='rotate(45 11.27 11.42)'/><path d='M16.02 6.67c2.75 0.5 4.5 2.75 3.5 5.5-1 2.5 -4.25 2.25 -5.25 4.75-0.5 1.5 0.25 3 1.75 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.27 3.17v3.5' transform='rotate(45 11.27 11.42)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.27 1.17a2 2 0 0 1 2 2V14.42l-2 7-2 -7V3.17a2 2 0 0 1 2 -2z' transform='rotate(45 11.27 11.42)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.02 6.67c2.75 0.5 4.5 2.75 3.5 5.5-1 2.5 -4.25 2.25 -5.25 4.75-0.5 1.5 0.25 3 1.75 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.27 1.17a2 2 0 0 1 2 2V14.42l-2 7-2 -7V3.17a2 2 0 0 1 2 -2z' transform='rotate(45 11.27 11.42)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.27 1.17a2 2 0 0 1 2 2V14.42l-2 7-2 -7V3.17a2 2 0 0 1 2 -2z' transform='rotate(45 11.27 11.42)'/><path d='M11.27 3.17v3.5' transform='rotate(45 11.27 11.42)'/><path d='M16.02 6.67c2.75 0.5 4.5 2.75 3.5 5.5-1 2.5 -4.25 2.25 -5.25 4.75-0.5 1.5 0.25 3 1.75 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
