<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 3.75h1.45c.8 0 1.45.6 1.55 1.35l.2 1.4L6.75 14.35c.1.9.85 1.55 1.8 1.55h9.25c.85 0 1.6-.6 1.75-1.45L20.8 8.3c.2-.95-.5-1.8-1.45-1.8H5.6'/><circle cx='9' cy='19.75' r='1.25' fill='currentColor'/><circle cx='17.25' cy='19.75' r='1.25' fill='currentColor'/><path d='M13.25 8.5v4.75M10.9 10.9h4.7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 8.5v4.75M10.9 10.9h4.7' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 6.5h13.95c.95 0 1.65.85 1.45 1.8l-1.25 6.15a1.8 1.8 0 0 1-1.75 1.45H8.55a1.8 1.8 0 0 1-1.8-1.55z'/><circle cx='9' cy='19.75' r='1.25'/><circle cx='17.25' cy='19.75' r='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 3.75h1.45c.8 0 1.45.6 1.55 1.35l.2 1.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.6 6.5h13.95c.95 0 1.65.85 1.45 1.8l-1.25 6.15a1.8 1.8 0 0 1-1.75 1.45H8.55a1.8 1.8 0 0 1-1.8-1.55z'/><circle cx='9' cy='19.75' r='1.25'/><circle cx='17.25' cy='19.75' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 3.75h1.45c.8 0 1.45.6 1.55 1.35l.2 1.4L6.75 14.35c.1.9.85 1.55 1.8 1.55h9.25c.85 0 1.6-.6 1.75-1.45L20.8 8.3c.2-.95-.5-1.8-1.45-1.8H5.6'/><circle cx='9' cy='19.75' r='1.25' fill='currentColor'/><circle cx='17.25' cy='19.75' r='1.25' fill='currentColor'/><path d='M13.25 8.5v4.75M10.9 10.9h4.7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
