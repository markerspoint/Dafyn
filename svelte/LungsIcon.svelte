<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 8.5C9.5 7 8.75 6 7.5 6.25 4.75 6.75 3.25 11 3.25 16.5c0 2 1 3.25 2.75 3.25 2 0 3.5-1.25 3.5-3.5z'/><path d='M14.5 8.5c0-1.5.75-2.5 2-2.25 2.75.5 4.25 4.75 4.25 10.25 0 2-1 3.25-2.75 3.25-2 0-3.5-1.25-3.5-3.5z'/><path d='M12 3v7.5M12 10.5l-3 2.5M12 10.5l3 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.5l-3 2.5M12 10.5l3 2.5' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 8.5C9.5 7 8.75 6 7.5 6.25 4.75 6.75 3.25 11 3.25 16.5c0 2 1 3.25 2.75 3.25 2 0 3.5-1.25 3.5-3.5z'/><path d='M14.5 8.5c0-1.5.75-2.5 2-2.25 2.75.5 4.25 4.75 4.25 10.25 0 2-1 3.25-2.75 3.25-2 0-3.5-1.25-3.5-3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3v7.5M12 10.5l-3 2.5M12 10.5l3 2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 8.5C9.5 7 8.75 6 7.5 6.25 4.75 6.75 3.25 11 3.25 16.5c0 2 1 3.25 2.75 3.25 2 0 3.5-1.25 3.5-3.5z'/><path d='M14.5 8.5c0-1.5.75-2.5 2-2.25 2.75.5 4.25 4.75 4.25 10.25 0 2-1 3.25-2.75 3.25-2 0-3.5-1.25-3.5-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 8.5C9.5 7 8.75 6 7.5 6.25 4.75 6.75 3.25 11 3.25 16.5c0 2 1 3.25 2.75 3.25 2 0 3.5-1.25 3.5-3.5z'/><path d='M14.5 8.5c0-1.5.75-2.5 2-2.25 2.75.5 4.25 4.75 4.25 10.25 0 2-1 3.25-2.75 3.25-2 0-3.5-1.25-3.5-3.5z'/><path d='M12 3v7.5M12 10.5l-3 2.5M12 10.5l3 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
