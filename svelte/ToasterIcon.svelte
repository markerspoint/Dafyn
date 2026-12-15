<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 13a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5v3.5a4 4 0 0 1-4 4h-9.5a4 4 0 0 1-4-4z'/><path d='M7.5 8.5V5.75a2.25 2.25 0 0 1 2.25-2.25h4.5a2.25 2.25 0 0 1 2.25 2.25V8.5z'/><path d='M16.75 12.5v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5h14' stroke-width='1.5'/><path d='M16.75 12.5v3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 13a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5v3.5a4 4 0 0 1-4 4h-9.5a4 4 0 0 1-4-4z'/><path d='M7.5 8.5V5.75a2.25 2.25 0 0 1 2.25-2.25h4.5a2.25 2.25 0 0 1 2.25 2.25V8.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 13a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5v3.5a4 4 0 0 1-4 4h-9.5a4 4 0 0 1-4-4z'/><path d='M7.5 8.5V5.75a2.25 2.25 0 0 1 2.25-2.25h4.5a2.25 2.25 0 0 1 2.25 2.25V8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 13a4.5 4.5 0 0 1 4.5-4.5h8.5a4.5 4.5 0 0 1 4.5 4.5v3.5a4 4 0 0 1-4 4h-9.5a4 4 0 0 1-4-4z'/><path d='M7.5 8.5V5.75a2.25 2.25 0 0 1 2.25-2.25h4.5a2.25 2.25 0 0 1 2.25 2.25V8.5z'/><path d='M16.75 12.5v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
