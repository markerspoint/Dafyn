<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 9.5H6a2.25 2.25 0 0 0-2.25 2.25V18.25A2.25 2.25 0 0 0 6 20.5h4.75'/><rect x='10.75' y='3.5' width='9.5' height='17' rx='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.25 8h2.5M14.25 11.75h2.5M14.25 15.5h2.5M6.75 13.25h1M6.75 16.75h1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.75' y='9' width='8' height='11.5' rx='2.25'/><rect x='10.75' y='3.5' width='9.5' height='17' rx='2.75'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 8h2.5M14.25 11.75h2.5M14.25 15.5h2.5M6.75 13.25h1M6.75 16.75h1'/><path d='M10.75 10.5v9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='9' width='8' height='11.5' rx='2.25'/><rect x='10.75' y='3.5' width='9.5' height='17' rx='2.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.75' y='9' width='8' height='11.5' rx='2.25'/><rect x='10.75' y='3.5' width='9.5' height='17' rx='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 9.5H6a2.25 2.25 0 0 0-2.25 2.25V18.25A2.25 2.25 0 0 0 6 20.5h4.75'/><rect x='10.75' y='3.5' width='9.5' height='17' rx='2.75'/><path d='M14.25 8h2.5M14.25 11.75h2.5M14.25 15.5h2.5M6.75 13.25h1M6.75 16.75h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
