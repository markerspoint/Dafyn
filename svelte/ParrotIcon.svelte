<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 20.75l1.25-3.75A6 6 0 0 1 5.5 12V9.25a5.75 5.75 0 0 1 10-3.9c2.5.25 4 2.25 4 5 0 1.25-.35 2.25-1 3-.35-1.25-1.1-2-2.5-2.25-.25 2.75-1.25 4.75-3 6.25l1 3.4z'/><path d='M15.5 5.5c-.75 1.5-.6 3.75.5 5.5'/><path d='M8.25 12.75c.75 2 2.25 3 4 3'/><path d='M11.5 8.5v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 5.5c-.75 1.5-.6 3.75.5 5.5'/><path d='M8.25 12.75c.75 2 2.25 3 4 3'/><path d='M11.5 8.5v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 20.75l1.25-3.75A6 6 0 0 1 5.5 12V9.25a5.75 5.75 0 0 1 10-3.9c2.5.25 4 2.25 4 5 0 1.25-.35 2.25-1 3-.35-1.25-1.1-2-2.5-2.25-.25 2.75-1.25 4.75-3 6.25l1 3.4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7 20.75l1.25-3.75A6 6 0 0 1 5.5 12V9.25a5.75 5.75 0 0 1 10-3.9c2.5.25 4 2.25 4 5 0 1.25-.35 2.25-1 3-.35-1.25-1.1-2-2.5-2.25-.25 2.75-1.25 4.75-3 6.25l1 3.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 20.75l1.25-3.75A6 6 0 0 1 5.5 12V9.25a5.75 5.75 0 0 1 10-3.9c2.5.25 4 2.25 4 5 0 1.25-.35 2.25-1 3-.35-1.25-1.1-2-2.5-2.25-.25 2.75-1.25 4.75-3 6.25l1 3.4z'/><path d='M15.5 5.5c-.75 1.5-.6 3.75.5 5.5'/><path d='M8.25 12.75c.75 2 2.25 3 4 3'/><path d='M11.5 8.5v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
