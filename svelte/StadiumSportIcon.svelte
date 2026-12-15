<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.06a8.5 3.78 0 0 1 17 0v4.72c0 2.36 -3.78 4.25 -8.5 4.25s-8.5 -1.89 -8.5 -4.25z'/><path d='M3.5 11.06c0 2.08 3.78 3.78 8.5 3.78s8.5 -1.7 8.5 -3.78'/><ellipse cx='12' cy='11.06' rx='4.25' ry='1.42'/><path d='M5.15 8.93V3.97M18.85 8.93V3.97M3.97 3.97h2.36M17.67 3.97h2.36'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.06c0 2.08 3.78 3.78 8.5 3.78s8.5 -1.7 8.5 -3.78' stroke-width='1.6'/><ellipse cx='12' cy='11.06' rx='4.25' ry='1.42' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.06a8.5 3.78 0 0 1 17 0v4.72c0 2.36 -3.78 4.25 -8.5 4.25s-8.5 -1.89 -8.5 -4.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.15 8.93V3.97M18.85 8.93V3.97M3.97 3.97h2.36M17.67 3.97h2.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.06a8.5 3.78 0 0 1 17 0v4.72c0 2.36 -3.78 4.25 -8.5 4.25s-8.5 -1.89 -8.5 -4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.06a8.5 3.78 0 0 1 17 0v4.72c0 2.36 -3.78 4.25 -8.5 4.25s-8.5 -1.89 -8.5 -4.25z'/><path d='M3.5 11.06c0 2.08 3.78 3.78 8.5 3.78s8.5 -1.7 8.5 -3.78'/><ellipse cx='12' cy='11.06' rx='4.25' ry='1.42'/><path d='M5.15 8.93V3.97M18.85 8.93V3.97M3.97 3.97h2.36M17.67 3.97h2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
