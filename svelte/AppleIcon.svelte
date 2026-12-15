<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25c-1.5-1-3.25-1.25-4.75-.75C4.5 8.5 3.5 11.75 4.5 15.25c1 3.5 3.5 5.5 5.5 5.5.75 0 1.25-.25 2-.25s1.25.25 2 .25c2 0 4.5-2 5.5-5.5 1-3.5 0-6.75-2.75-7.75-1.5-.5-3.25-.25-4.75.75z'/><path d='M13.25 5.5c.5-1.75 2-2.75 4-2.75 0 2-1.25 3.25-4 2.75z'/><path d='M12 8.25c0-1.75.25-3 1-4'/><path d='M7.25 12a3 3 0 0 1 1.5-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 12a3 3 0 0 1 1.5-2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25c-1.5-1-3.25-1.25-4.75-.75C4.5 8.5 3.5 11.75 4.5 15.25c1 3.5 3.5 5.5 5.5 5.5.75 0 1.25-.25 2-.25s1.25.25 2 .25c2 0 4.5-2 5.5-5.5 1-3.5 0-6.75-2.75-7.75-1.5-.5-3.25-.25-4.75.75z'/><path d='M13.25 5.5c.5-1.75 2-2.75 4-2.75 0 2-1.25 3.25-4 2.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25c0-1.75.25-3 1-4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.25c-1.5-1-3.25-1.25-4.75-.75C4.5 8.5 3.5 11.75 4.5 15.25c1 3.5 3.5 5.5 5.5 5.5.75 0 1.25-.25 2-.25s1.25.25 2 .25c2 0 4.5-2 5.5-5.5 1-3.5 0-6.75-2.75-7.75-1.5-.5-3.25-.25-4.75.75z'/><path d='M13.25 5.5c.5-1.75 2-2.75 4-2.75 0 2-1.25 3.25-4 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25c-1.5-1-3.25-1.25-4.75-.75C4.5 8.5 3.5 11.75 4.5 15.25c1 3.5 3.5 5.5 5.5 5.5.75 0 1.25-.25 2-.25s1.25.25 2 .25c2 0 4.5-2 5.5-5.5 1-3.5 0-6.75-2.75-7.75-1.5-.5-3.25-.25-4.75.75z'/><path d='M13.25 5.5c.5-1.75 2-2.75 4-2.75 0 2-1.25 3.25-4 2.75z'/><path d='M12 8.25c0-1.75.25-3 1-4'/><path d='M7.25 12a3 3 0 0 1 1.5-2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
