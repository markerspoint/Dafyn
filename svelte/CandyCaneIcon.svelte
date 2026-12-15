<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 19.25V8.5A6 6 0 0 1 18 8.5V9.75a2 2 0 0 1-4 0V8.5a2 2 0 0 0-4 0v10.75a2 2 0 0 1-4 0z'/><path d='M6 14.25l4-2M6 18.25l4-2M14 7.25l4-1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 13.8l2.2-1.1M6.9 17.8l2.2-1.1M14.9 6.9l2.2-.8' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 19.25V8.5A6 6 0 0 1 18 8.5V9.75a2 2 0 0 1-4 0V8.5a2 2 0 0 0-4 0v10.75a2 2 0 0 1-4 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 19.25V8.5A6 6 0 0 1 18 8.5V9.75a2 2 0 0 1-4 0V8.5a2 2 0 0 0-4 0v10.75a2 2 0 0 1-4 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 19.25V8.5A6 6 0 0 1 18 8.5V9.75a2 2 0 0 1-4 0V8.5a2 2 0 0 0-4 0v10.75a2 2 0 0 1-4 0z'/><path d='M6 14.25l4-2M6 18.25l4-2M14 7.25l4-1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
