<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.6a1.25 1.25 0 0 1 .65-1.1l5.25-2.8a1.25 1.25 0 0 1 1.2 0l5.25 2.8a1.25 1.25 0 0 1 .65 1.1v4.65a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5z'/><path d='M9 11.75h6M9 14h6'/><path d='M8.5 16.75v3.75M15.5 16.75v3.75'/><path d='M12 6.5V3.5M6.75 3.5h10.5M15.25 2 17.25 3.5l-2 1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 11.75h6M9 14h6' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.6a1.25 1.25 0 0 1 .65-1.1l5.25-2.8a1.25 1.25 0 0 1 1.2 0l5.25 2.8a1.25 1.25 0 0 1 .65 1.1v4.65a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 16.75v3.75M15.5 16.75v3.75'/><path d='M12 6.5V3.5M6.75 3.5h10.5M15.25 2 17.25 3.5l-2 1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 10.6a1.25 1.25 0 0 1 .65-1.1l5.25-2.8a1.25 1.25 0 0 1 1.2 0l5.25 2.8a1.25 1.25 0 0 1 .65 1.1v4.65a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.6a1.25 1.25 0 0 1 .65-1.1l5.25-2.8a1.25 1.25 0 0 1 1.2 0l5.25 2.8a1.25 1.25 0 0 1 .65 1.1v4.65a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5z'/><path d='M9 11.75h6M9 14h6'/><path d='M8.5 16.75v3.75M15.5 16.75v3.75'/><path d='M12 6.5V3.5M6.75 3.5h10.5M15.25 2 17.25 3.5l-2 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
