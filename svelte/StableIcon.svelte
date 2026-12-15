<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.75c0-.6.3-1.15.8-1.5l7.1-4.6a2 2 0 0 1 2.2 0l7.1 4.6c.5.35.8.9.8 1.5V18.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><rect x='5.75' y='12.5' width='4.75' height='8' rx='1'/><rect x='13.5' y='12.5' width='4.75' height='8' rx='1'/><path d='M5.75 16.25h4.75M13.5 16.25h4.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='12.5' width='4.75' height='9' rx='1' fill='black'/><rect x='13.5' y='12.5' width='4.75' height='9' rx='1' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.75c0-.6.3-1.15.8-1.5l7.1-4.6a2 2 0 0 1 2.2 0l7.1 4.6c.5.35.8.9.8 1.5V18.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 16.25h4.75M13.5 16.25h4.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 10.75c0-.6.3-1.15.8-1.5l7.1-4.6a2 2 0 0 1 2.2 0l7.1 4.6c.5.35.8.9.8 1.5V18.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.75c0-.6.3-1.15.8-1.5l7.1-4.6a2 2 0 0 1 2.2 0l7.1 4.6c.5.35.8.9.8 1.5V18.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><rect x='5.75' y='12.5' width='4.75' height='8' rx='1'/><rect x='13.5' y='12.5' width='4.75' height='8' rx='1'/><path d='M5.75 16.25h4.75M13.5 16.25h4.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
