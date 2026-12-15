<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 5.22a2.5 2.5 0 0 1 2.5 -2.5h2A2.5 2.5 0 0 1 16.28 5.22v8.5h-7z' transform='rotate(45 12.78 11.22)'/><path d='M10.28 13.72h5V16.22l-3 3.5h-2z' transform='rotate(45 12.78 11.22)'/><path d='M3.78 20.22h7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.28 5.22a2.5 2.5 0 0 1 2.5 -2.5h2A2.5 2.5 0 0 1 16.28 5.22v8.5h-7z' transform='rotate(45 12.78 11.22)'/><path d='M10.28 13.72h5V16.22l-3 3.5h-2z' transform='rotate(45 12.78 11.22)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 13.72h6' stroke-width='1.5' transform='rotate(45 12.78 11.22)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 5.22a2.5 2.5 0 0 1 2.5 -2.5h2A2.5 2.5 0 0 1 16.28 5.22v8.5h-7z' transform='rotate(45 12.78 11.22)'/><path d='M10.28 13.72h5V16.22l-3 3.5h-2z' transform='rotate(45 12.78 11.22)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.78 20.22h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.28 5.22a2.5 2.5 0 0 1 2.5 -2.5h2A2.5 2.5 0 0 1 16.28 5.22v8.5h-7z' transform='rotate(45 12.78 11.22)'/><path d='M10.28 13.72h5V16.22l-3 3.5h-2z' transform='rotate(45 12.78 11.22)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 5.22a2.5 2.5 0 0 1 2.5 -2.5h2A2.5 2.5 0 0 1 16.28 5.22v8.5h-7z' transform='rotate(45 12.78 11.22)'/><path d='M10.28 13.72h5V16.22l-3 3.5h-2z' transform='rotate(45 12.78 11.22)'/><path d='M3.78 20.22h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
