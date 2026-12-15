<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/><path d='M8.5 12.25h7'/><path d='M8.25 17.25c.75-1.75 1.75-2 2-.5s1.25 1.25 2.25-.25c.5-.75 1.25-.5 1.75.5h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19' stroke-width='1.75'/><path d='M8.5 12.25h7'/><path d='M8.25 17.25c.75-1.75 1.75-2 2-.5s1.25 1.25 2.25-.25c.5-.75 1.25-.5 1.75.5h1' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/><path d='M8.5 12.25h7'/><path d='M8.25 17.25c.75-1.75 1.75-2 2-.5s1.25 1.25 2.25-.25c.5-.75 1.25-.5 1.75.5h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
