<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11a9 4 0 0 1 18 0v5c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/><path d='M3 11c0 2.2 4 4 9 4s9-1.8 9-4'/><ellipse cx='12' cy='11' rx='4.5' ry='1.5'/><path d='M4.75 8.75V3.5M19.25 8.75V3.5M3.5 3.5h2.5M18 3.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11c0 2.2 4 4 9 4s9-1.8 9-4' stroke-width='1.6'/><ellipse cx='12' cy='11' rx='4.5' ry='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11a9 4 0 0 1 18 0v5c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 8.75V3.5M19.25 8.75V3.5M3.5 3.5h2.5M18 3.5h2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 11a9 4 0 0 1 18 0v5c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11a9 4 0 0 1 18 0v5c0 2.5-4 4.5-9 4.5s-9-2-9-4.5z'/><path d='M3 11c0 2.2 4 4 9 4s9-1.8 9-4'/><ellipse cx='12' cy='11' rx='4.5' ry='1.5'/><path d='M4.75 8.75V3.5M19.25 8.75V3.5M3.5 3.5h2.5M18 3.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
