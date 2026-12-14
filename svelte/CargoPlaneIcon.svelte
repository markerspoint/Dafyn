<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14.5a1.5 1.5 0 0 1-1.45-1.1L2.6 5.4A1.5 1.5 0 0 1 4.05 3.5h.7a1.5 1.5 0 0 1 1.2.6L9.5 8.5H18a3 3 0 0 1 0 6z'/><path d='M9.5 14.5 7.75 19.25a.75.75 0 0 0 .7 1h1.1c.3 0 .55-.13.75-.35L14.5 14.5'/><rect x='16.25' y='17.25' width='4.75' height='3.75' rx='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 11.5h2.5' stroke-width='1.6'/><path d='M18.62 17.25v1.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14.5a1.5 1.5 0 0 1-1.45-1.1L2.6 5.4A1.5 1.5 0 0 1 4.05 3.5h.7a1.5 1.5 0 0 1 1.2.6L9.5 8.5H18a3 3 0 0 1 0 6z'/><path d='M9.5 14.5 7.75 19.25a.75.75 0 0 0 .7 1h1.1c.3 0 .55-.13.75-.35L14.5 14.5z'/><rect x='16.25' y='17.25' width='4.75' height='3.75' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M5 14.5a1.5 1.5 0 0 1-1.45-1.1L2.6 5.4A1.5 1.5 0 0 1 4.05 3.5h.7a1.5 1.5 0 0 1 1.2.6L9.5 8.5H18a3 3 0 0 1 0 6z'/><path d='M9.5 14.5 7.75 19.25a.75.75 0 0 0 .7 1h1.1c.3 0 .55-.13.75-.35L14.5 14.5z'/><rect x='16.25' y='17.25' width='4.75' height='3.75' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 14.5a1.5 1.5 0 0 1-1.45-1.1L2.6 5.4A1.5 1.5 0 0 1 4.05 3.5h.7a1.5 1.5 0 0 1 1.2.6L9.5 8.5H18a3 3 0 0 1 0 6z'/><path d='M9.5 14.5 7.75 19.25a.75.75 0 0 0 .7 1h1.1c.3 0 .55-.13.75-.35L14.5 14.5'/><rect x='16.25' y='17.25' width='4.75' height='3.75' rx='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
