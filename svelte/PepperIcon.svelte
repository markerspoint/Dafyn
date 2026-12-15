<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.75-1.25-4.75-1.25-6.5.75-1.75 2-1.75 5.5-.75 8.75.9 2.9 3 4.5 4.75 4.5.9 0 1.5-.5 2.5-.5s1.6.5 2.5.5c1.75 0 3.85-1.6 4.75-4.5 1-3.25 1-6.75-.75-8.75C16.75 5.75 13.75 5.75 12 7z'/><path d='M9.25 10c-.5 3-.25 6.25.75 9M14.75 10c.5 3 .25 6.25-.75 9'/><path d='M12 7c0-2 .75-3.25 2.5-4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 10c-.5 3-.25 6.25.75 9M14.75 10c.5 3 .25 6.25-.75 9' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.75-1.25-4.75-1.25-6.5.75-1.75 2-1.75 5.5-.75 8.75.9 2.9 3 4.5 4.75 4.5.9 0 1.5-.5 2.5-.5s1.6.5 2.5.5c1.75 0 3.85-1.6 4.75-4.5 1-3.25 1-6.75-.75-8.75C16.75 5.75 13.75 5.75 12 7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c0-2 .75-3.25 2.5-4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7c-1.75-1.25-4.75-1.25-6.5.75-1.75 2-1.75 5.5-.75 8.75.9 2.9 3 4.5 4.75 4.5.9 0 1.5-.5 2.5-.5s1.6.5 2.5.5c1.75 0 3.85-1.6 4.75-4.5 1-3.25 1-6.75-.75-8.75C16.75 5.75 13.75 5.75 12 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7c-1.75-1.25-4.75-1.25-6.5.75-1.75 2-1.75 5.5-.75 8.75.9 2.9 3 4.5 4.75 4.5.9 0 1.5-.5 2.5-.5s1.6.5 2.5.5c1.75 0 3.85-1.6 4.75-4.5 1-3.25 1-6.75-.75-8.75C16.75 5.75 13.75 5.75 12 7z'/><path d='M9.25 10c-.5 3-.25 6.25.75 9M14.75 10c.5 3 .25 6.25-.75 9'/><path d='M12 7c0-2 .75-3.25 2.5-4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
