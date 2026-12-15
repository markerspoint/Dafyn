<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 5.17h6v12.5a3 3 0 0 1 -6 0z' transform='rotate(40 10.33 13.67)'/><path d='M5.83 5.17h9' transform='rotate(40 10.33 13.67)'/><path d='M7.33 12.67h6' transform='rotate(40 10.33 13.67)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.33 5.17h6v12.5a3 3 0 0 1 -6 0z' transform='rotate(40 10.33 13.67)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 12.67h6' transform='rotate(40 10.33 13.67)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 5.17h6v12.5a3 3 0 0 1 -6 0z' transform='rotate(40 10.33 13.67)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.83 5.17h9' transform='rotate(40 10.33 13.67)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.33 5.17h6v12.5a3 3 0 0 1 -6 0z' transform='rotate(40 10.33 13.67)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 5.17h6v12.5a3 3 0 0 1 -6 0z' transform='rotate(40 10.33 13.67)'/><path d='M5.83 5.17h9' transform='rotate(40 10.33 13.67)'/><path d='M7.33 12.67h6' transform='rotate(40 10.33 13.67)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
