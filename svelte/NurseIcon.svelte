<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.25V4.6c0-.6.4-1.1 1-1.25L12 2.75l3.25.6c.6.15 1 .65 1 1.25v2.65z'/><path d='M8.75 7.25v1.5a3.25 3.25 0 0 0 6.5 0v-1.5'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.9v2.3M10.85 5.05h2.3' stroke-width='1.3'/><path d='M8 7.25h8' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.25V4.6c0-.6.4-1.1 1-1.25L12 2.75l3.25.6c.6.15 1 .65 1 1.25v2.65z'/><path d='M8.75 7.25v1.5a3.25 3.25 0 0 0 6.5 0v-1.5z'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 7.25V4.6c0-.6.4-1.1 1-1.25L12 2.75l3.25.6c.6.15 1 .65 1 1.25v2.65z'/><path d='M8.75 7.25v1.5a3.25 3.25 0 0 0 6.5 0v-1.5z'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.25V4.6c0-.6.4-1.1 1-1.25L12 2.75l3.25.6c.6.15 1 .65 1 1.25v2.65z'/><path d='M8.75 7.25v1.5a3.25 3.25 0 0 0 6.5 0v-1.5'/><path d='M4.5 20.5v-.75a5.5 5.5 0 0 1 5.5-5.5h4a5.5 5.5 0 0 1 5.5 5.5v.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
