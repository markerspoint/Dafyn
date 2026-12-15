<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 3c-4 0-6.5 4-6.5 9s2.5 9 6.5 9c3 0 4.5-2 4.5-4.5 0-1.5-1.25-2.5-1.25-4.5s1.25-3 1.25-4.5C15 5 13.5 3 10.5 3z'/><path d='M14.25 12h2a2.5 2.5 0 0 1 2.5 2.5v6'/><path d='M8.5 9c-1 1.75-1 4.25 0 6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9c-1 1.75-1 4.25 0 6' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 3c-4 0-6.5 4-6.5 9s2.5 9 6.5 9c3 0 4.5-2 4.5-4.5 0-1.5-1.25-2.5-1.25-4.5s1.25-3 1.25-4.5C15 5 13.5 3 10.5 3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 12h2a2.5 2.5 0 0 1 2.5 2.5v6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.5 3c-4 0-6.5 4-6.5 9s2.5 9 6.5 9c3 0 4.5-2 4.5-4.5 0-1.5-1.25-2.5-1.25-4.5s1.25-3 1.25-4.5C15 5 13.5 3 10.5 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 3c-4 0-6.5 4-6.5 9s2.5 9 6.5 9c3 0 4.5-2 4.5-4.5 0-1.5-1.25-2.5-1.25-4.5s1.25-3 1.25-4.5C15 5 13.5 3 10.5 3z'/><path d='M14.25 12h2a2.5 2.5 0 0 1 2.5 2.5v6'/><path d='M8.5 9c-1 1.75-1 4.25 0 6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
