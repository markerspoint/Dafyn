<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25a2 2 0 0 1 .6-1.4L8.4 4.1A2 2 0 0 1 9.8 3.5h7.7A2.5 2.5 0 0 1 20 6v12.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 5 18.5z'/><path d='M12 7h4.5'/><path d='M12.5 10.75c1.65 1.95 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3.95-2.65 2.6-4.6z'/><path d='M3.75 5.25 5.5 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7h4.5'/><path d='M12.5 10.75c1.65 1.95 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3.95-2.65 2.6-4.6z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25a2 2 0 0 1 .6-1.4L8.4 4.1A2 2 0 0 1 9.8 3.5h7.7A2.5 2.5 0 0 1 20 6v12.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 5 18.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 5.25 5.5 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 8.25a2 2 0 0 1 .6-1.4L8.4 4.1A2 2 0 0 1 9.8 3.5h7.7A2.5 2.5 0 0 1 20 6v12.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 5 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25a2 2 0 0 1 .6-1.4L8.4 4.1A2 2 0 0 1 9.8 3.5h7.7A2.5 2.5 0 0 1 20 6v12.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 5 18.5z'/><path d='M12 7h4.5'/><path d='M12.5 10.75c1.65 1.95 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3.95-2.65 2.6-4.6z'/><path d='M3.75 5.25 5.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
