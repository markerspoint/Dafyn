<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-5.25-.75-9.25-2.5-12.25L16.6 3.9a.8.8 0 0 0-1.45-.4L13.5 6.25C10.25 7.25 7.25 10 4.75 13.5a2.5 2.5 0 0 0 .75 3.6l.9.55a2.5 2.5 0 0 0 2.8-.15l2.3-1.75C12.25 17.25 12.5 19 12.5 21z'/><path d='M14.25 12.25 17.5 10.5M12.75 16.25l6.25-2M9.75 9.75l2.5 2'/><path d='M13 9.5v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 12.25 17.5 10.5M12.75 16.25l6.25-2M9.75 9.75l2.5 2'/><path d='M13 9.5v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-5.25-.75-9.25-2.5-12.25L16.6 3.9a.8.8 0 0 0-1.45-.4L13.5 6.25C10.25 7.25 7.25 10 4.75 13.5a2.5 2.5 0 0 0 .75 3.6l.9.55a2.5 2.5 0 0 0 2.8-.15l2.3-1.75C12.25 17.25 12.5 19 12.5 21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.5 21c0-5.25-.75-9.25-2.5-12.25L16.6 3.9a.8.8 0 0 0-1.45-.4L13.5 6.25C10.25 7.25 7.25 10 4.75 13.5a2.5 2.5 0 0 0 .75 3.6l.9.55a2.5 2.5 0 0 0 2.8-.15l2.3-1.75C12.25 17.25 12.5 19 12.5 21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.5 21c0-5.25-.75-9.25-2.5-12.25L16.6 3.9a.8.8 0 0 0-1.45-.4L13.5 6.25C10.25 7.25 7.25 10 4.75 13.5a2.5 2.5 0 0 0 .75 3.6l.9.55a2.5 2.5 0 0 0 2.8-.15l2.3-1.75C12.25 17.25 12.5 19 12.5 21z'/><path d='M14.25 12.25 17.5 10.5M12.75 16.25l6.25-2M9.75 9.75l2.5 2'/><path d='M13 9.5v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
