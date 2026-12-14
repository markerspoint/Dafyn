<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h4c.5 3.5 1.5 6 3.5 8.5 1.5 1.75 2.75 3.25 2.75 5 0 2-1.5 3.5-3.5 3.5-1.25 0-2-.75-2.75-.75s-1 .75-2 .75-1.25-.75-2-.75-1.5.75-2.75.75c-2 0-3.5-1.5-3.5-3.5 0-1.75 1.25-3.25 2.75-5C8.5 9.5 9.5 7 10 3.5z'/><path d='M8.5 17.25c.5-.6 1.15-.9 2-.9M15.5 17.25c-.5-.6-1.15-.9-2-.9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 17.25c.5-.6 1.15-.9 2-.9M15.5 17.25c-.5-.6-1.15-.9-2-.9' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h4c.5 3.5 1.5 6 3.5 8.5 1.5 1.75 2.75 3.25 2.75 5 0 2-1.5 3.5-3.5 3.5-1.25 0-2-.75-2.75-.75s-1 .75-2 .75-1.25-.75-2-.75-1.5.75-2.75.75c-2 0-3.5-1.5-3.5-3.5 0-1.75 1.25-3.25 2.75-5C8.5 9.5 9.5 7 10 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M10 3.5h4c.5 3.5 1.5 6 3.5 8.5 1.5 1.75 2.75 3.25 2.75 5 0 2-1.5 3.5-3.5 3.5-1.25 0-2-.75-2.75-.75s-1 .75-2 .75-1.25-.75-2-.75-1.5.75-2.75.75c-2 0-3.5-1.5-3.5-3.5 0-1.75 1.25-3.25 2.75-5C8.5 9.5 9.5 7 10 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5h4c.5 3.5 1.5 6 3.5 8.5 1.5 1.75 2.75 3.25 2.75 5 0 2-1.5 3.5-3.5 3.5-1.25 0-2-.75-2.75-.75s-1 .75-2 .75-1.25-.75-2-.75-1.5.75-2.75.75c-2 0-3.5-1.5-3.5-3.5 0-1.75 1.25-3.25 2.75-5C8.5 9.5 9.5 7 10 3.5z'/><path d='M8.5 17.25c.5-.6 1.15-.9 2-.9M15.5 17.25c-.5-.6-1.15-.9-2-.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
