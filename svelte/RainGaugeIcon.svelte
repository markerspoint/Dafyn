<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.75h14.5a.75.75 0 0 1 .6 1.2L16.5 9.5h-9L4.15 4.95a.75.75 0 0 1 .6-1.2z'/><path d='M8 9.5v8.5a2.5 2.5 0 0 0 2.5 2.5h3a2.5 2.5 0 0 0 2.5-2.5V9.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.5 13h2M10.5 16.5h2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.75 3.75h14.5a.75.75 0 0 1 .6 1.2L16.5 9.5h-9L4.15 4.95a.75.75 0 0 1 .6-1.2z'/><rect x='8' y='9.5' width='8' height='11' rx='2.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 13h2M10.5 16.5h2' stroke-width='1.6'/><path d='M7.5 9.5h9' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.75h14.5a.75.75 0 0 1 .6 1.2L16.5 9.5h-9L4.15 4.95a.75.75 0 0 1 .6-1.2z'/><rect x='8' y='9.5' width='8' height='11' rx='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.75 3.75h14.5a.75.75 0 0 1 .6 1.2L16.5 9.5h-9L4.15 4.95a.75.75 0 0 1 .6-1.2z'/><rect x='8' y='9.5' width='8' height='11' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.75h14.5a.75.75 0 0 1 .6 1.2L16.5 9.5h-9L4.15 4.95a.75.75 0 0 1 .6-1.2z'/><path d='M8 9.5v8.5a2.5 2.5 0 0 0 2.5 2.5h3a2.5 2.5 0 0 0 2.5-2.5V9.5'/><path d='M10.5 13h2M10.5 16.5h2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
