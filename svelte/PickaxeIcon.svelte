<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.54 10.19C7.79 4.69 17.79 4.69 22.04 10.19 17.79 7.94 7.79 7.94 3.54 10.19z' transform='rotate(-40 12.79 11.94)'/><path d='M11.29 8.54v11.4a1.5 1.5 0 0 0 3 0V8.54' transform='rotate(-40 12.79 11.94)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.54 10.19C7.79 4.69 17.79 4.69 22.04 10.19 17.79 7.94 7.79 7.94 3.54 10.19z' transform='rotate(-40 12.79 11.94)'/><rect x='11.29' y='7.44' width='3' height='14' rx='1.5' transform='rotate(-40 12.79 11.94)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.79 8.19h4' transform='rotate(-40 12.79 11.94)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.54 10.19C7.79 4.69 17.79 4.69 22.04 10.19 17.79 7.94 7.79 7.94 3.54 10.19z' transform='rotate(-40 12.79 11.94)'/><rect x='11.29' y='7.44' width='3' height='14' rx='1.5' transform='rotate(-40 12.79 11.94)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.54 10.19C7.79 4.69 17.79 4.69 22.04 10.19 17.79 7.94 7.79 7.94 3.54 10.19z' transform='rotate(-40 12.79 11.94)'/><rect x='11.29' y='7.44' width='3' height='14' rx='1.5' transform='rotate(-40 12.79 11.94)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.54 10.19C7.79 4.69 17.79 4.69 22.04 10.19 17.79 7.94 7.79 7.94 3.54 10.19z' transform='rotate(-40 12.79 11.94)'/><path d='M11.29 8.54v11.4a1.5 1.5 0 0 0 3 0V8.54' transform='rotate(-40 12.79 11.94)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
