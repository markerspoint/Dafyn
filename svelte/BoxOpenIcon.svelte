<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5h15v7.5a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z'/><path d='M4.5 10.5 2.85 7.2a.8.8 0 0 1 .7-1.2H9.5l2.5 4.5M19.5 10.5l1.65-3.3a.8.8 0 0 0-.7-1.2H14.5L12 10.5'/><path d='M9.5 15h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 10.5h14' stroke-width='1.5'/><path d='M9.5 15h5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5h15v7.5a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z'/><path d='M4.5 10.5 2.85 7.2a.8.8 0 0 1 .7-1.2H9.5l2.5 4.5z'/><path d='M19.5 10.5l1.65-3.3a.8.8 0 0 0-.7-1.2H14.5L12 10.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 10.5h15v7.5a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z'/><path d='M4.5 10.5 2.85 7.2a.8.8 0 0 1 .7-1.2H9.5l2.5 4.5z'/><path d='M19.5 10.5l1.65-3.3a.8.8 0 0 0-.7-1.2H14.5L12 10.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5h15v7.5a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z'/><path d='M4.5 10.5 2.85 7.2a.8.8 0 0 1 .7-1.2H9.5l2.5 4.5M19.5 10.5l1.65-3.3a.8.8 0 0 0-.7-1.2H14.5L12 10.5'/><path d='M9.5 15h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
