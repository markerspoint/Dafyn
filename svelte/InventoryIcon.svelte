<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.6c0-.75.4-1.45 1.05-1.8l6.3-3.6a2.3 2.3 0 0 1 2.3 0l6.3 3.6c.65.35 1.05 1.05 1.05 1.8V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/><path d='M8 20.5V13.5c0-.55.45-1 1-1h6c.55 0 1 .45 1 1v7'/><path d='M8 16.5h8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20.5V13.5c0-.55.45-1 1-1h6c.55 0 1 .45 1 1v7z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.6c0-.75.4-1.45 1.05-1.8l6.3-3.6a2.3 2.3 0 0 1 2.3 0l6.3 3.6c.65.35 1.05 1.05 1.05 1.8V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 16.5h5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.6c0-.75.4-1.45 1.05-1.8l6.3-3.6a2.3 2.3 0 0 1 2.3 0l6.3 3.6c.65.35 1.05 1.05 1.05 1.8V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.6c0-.75.4-1.45 1.05-1.8l6.3-3.6a2.3 2.3 0 0 1 2.3 0l6.3 3.6c.65.35 1.05 1.05 1.05 1.8V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/><path d='M8 20.5V13.5c0-.55.45-1 1-1h6c.55 0 1 .45 1 1v7'/><path d='M8 16.5h8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
