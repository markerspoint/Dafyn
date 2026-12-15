<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 11.25h13a.75.75 0 0 1 .75.9l-1.6 7.1a1.75 1.75 0 0 1-1.7 1.25H8.05a1.75 1.75 0 0 1-1.7-1.25l-1.6-7.1a.75.75 0 0 1 .75-.9z'/><path d='M12 9C8.5 9 6 7.25 5.5 3.5c3.75 0 6 2 6.5 5.5z'/><path d='M12 7.5c.5-3 2.75-4.75 6-4.75-.25 3.25-2.5 5-6 4.75z'/><path d='M12 11.25V7.5'/><path d='M5.5 14h13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 14h15' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 11.25h13a.75.75 0 0 1 .75.9l-1.6 7.1a1.75 1.75 0 0 1-1.7 1.25H8.05a1.75 1.75 0 0 1-1.7-1.25l-1.6-7.1a.75.75 0 0 1 .75-.9z'/><path d='M12 9C8.5 9 6 7.25 5.5 3.5c3.75 0 6 2 6.5 5.5z'/><path d='M12 7.5c.5-3 2.75-4.75 6-4.75-.25 3.25-2.5 5-6 4.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.25V7.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 11.25h13a.75.75 0 0 1 .75.9l-1.6 7.1a1.75 1.75 0 0 1-1.7 1.25H8.05a1.75 1.75 0 0 1-1.7-1.25l-1.6-7.1a.75.75 0 0 1 .75-.9z'/><path d='M12 9C8.5 9 6 7.25 5.5 3.5c3.75 0 6 2 6.5 5.5z'/><path d='M12 7.5c.5-3 2.75-4.75 6-4.75-.25 3.25-2.5 5-6 4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 11.25h13a.75.75 0 0 1 .75.9l-1.6 7.1a1.75 1.75 0 0 1-1.7 1.25H8.05a1.75 1.75 0 0 1-1.7-1.25l-1.6-7.1a.75.75 0 0 1 .75-.9z'/><path d='M12 9C8.5 9 6 7.25 5.5 3.5c3.75 0 6 2 6.5 5.5z'/><path d='M12 7.5c.5-3 2.75-4.75 6-4.75-.25 3.25-2.5 5-6 4.75z'/><path d='M12 11.25V7.5'/><path d='M5.5 14h13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
