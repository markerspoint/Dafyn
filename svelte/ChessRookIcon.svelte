<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='3.25' width='11' height='5.25' rx='1.5'/><path d='M8.5 8.5l.75 8.75M15.5 8.5l-.75 8.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M10.25 3.25v2.25M13.75 3.25v2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.25h9' stroke-width='1.5'/><path d='M10.25 1.5v4M13.75 1.5v4' stroke-width='1.8'/><path d='M7.5 8.5h9' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='3.25' width='11' height='5.25' rx='1.5'/><path d='M8.5 8.5h7l-.75 8.75h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.5' y='3.25' width='11' height='5.25' rx='1.5'/><path d='M8.5 8.5h7l-.75 8.75h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='3.25' width='11' height='5.25' rx='1.5'/><path d='M8.5 8.5l.75 8.75M15.5 8.5l-.75 8.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M10.25 3.25v2.25M13.75 3.25v2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
