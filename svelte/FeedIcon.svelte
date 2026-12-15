<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9.5h15l-1.4 9.25a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M6.25 9.5c1-2 3.25-3.25 5.75-3.25s4.75 1.25 5.75 3.25z'/><path d='M6.25 13.75h11.5'/><path d='M4.75 9.25a7.25 7.25 0 0 1 14.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 9.5h14' stroke-width='1.4'/><path d='M6.25 13.75h11.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9.5h15l-1.4 9.25a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M6.25 9.5c1-2 3.25-3.25 5.75-3.25s4.75 1.25 5.75 3.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 9.25a7.25 7.25 0 0 1 14.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 9.5h15l-1.4 9.25a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M6.25 9.5c1-2 3.25-3.25 5.75-3.25s4.75 1.25 5.75 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9.5h15l-1.4 9.25a2 2 0 0 1-2 1.75H7.9a2 2 0 0 1-2-1.75z'/><path d='M6.25 9.5c1-2 3.25-3.25 5.75-3.25s4.75 1.25 5.75 3.25z'/><path d='M6.25 13.75h11.5'/><path d='M4.75 9.25a7.25 7.25 0 0 1 14.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
