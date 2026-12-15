<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='4.19' rx='1.68'/><path d='M5.3 9.07v7.96a2.09 2.09 0 0 0 2.09 2.09h9.22a2.09 2.09 0 0 0 2.09 -2.09V9.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.32 12.21h3.35'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.88' width='15.5' height='4.19' rx='1.68'/><rect x='5.3' y='9.07' width='13.41' height='10.05' rx='2.09'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.32 12.21h3.35'/><path d='M5.3 9.07h13.41' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='4.19' rx='1.68'/><rect x='5.3' y='9.07' width='13.41' height='10.05' rx='2.09'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.88' width='15.5' height='4.19' rx='1.68'/><rect x='5.3' y='9.07' width='13.41' height='10.05' rx='2.09'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='4.19' rx='1.68'/><path d='M5.3 9.07v7.96a2.09 2.09 0 0 0 2.09 2.09h9.22a2.09 2.09 0 0 0 2.09 -2.09V9.07'/><path d='M10.32 12.21h3.35'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
