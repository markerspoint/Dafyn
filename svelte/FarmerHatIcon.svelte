<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 12.75c0-4.25 1-8 4.25-8s4.25 3.75 4.25 8z'/><path d='M2.5 13.5c2 1.9 5.25 2.9 9.5 2.9s7.5-1 9.5-2.9c-2.75-.9-6-1.4-9.5-1.4s-6.75.5-9.5 1.4z'/><path d='M8 10.25h8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10.25h8'/><path d='M7.5 12.5h9' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 12.75c0-4.25 1-8 4.25-8s4.25 3.75 4.25 8z'/><path d='M2.5 13.5c2 1.9 5.25 2.9 9.5 2.9s7.5-1 9.5-2.9c-2.75-.9-6-1.4-9.5-1.4s-6.75.5-9.5 1.4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 12.75c0-4.25 1-8 4.25-8s4.25 3.75 4.25 8z'/><path d='M2.5 13.5c2 1.9 5.25 2.9 9.5 2.9s7.5-1 9.5-2.9c-2.75-.9-6-1.4-9.5-1.4s-6.75.5-9.5 1.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 12.75c0-4.25 1-8 4.25-8s4.25 3.75 4.25 8z'/><path d='M2.5 13.5c2 1.9 5.25 2.9 9.5 2.9s7.5-1 9.5-2.9c-2.75-.9-6-1.4-9.5-1.4s-6.75.5-9.5 1.4z'/><path d='M8 10.25h8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
