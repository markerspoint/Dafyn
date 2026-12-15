<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3.5L17.5 3.5Q20.5 3.5 20.5 6.5L20.5 10.5Q20.5 13 18 13L14 13Q13 13 13 14L13 18Q13 20.5 10.5 20.5L6.5 20.5Q3.5 20.5 3.5 17.5L3.5 6.5Q3.5 3.5 6.5 3.5z'/><path d='M9 3.5v4.5M3.5 13h5.5'/><path d='M9 8a5 5 0 0 1 4 5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.5 3.5L17.5 3.5Q20.5 3.5 20.5 6.5L20.5 10.5Q20.5 13 18 13L14 13Q13 13 13 14L13 18Q13 20.5 10.5 20.5L6.5 20.5Q3.5 20.5 3.5 17.5L3.5 6.5Q3.5 3.5 6.5 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4v4M4 13h5'/><path d='M9 8a5 5 0 0 1 4 5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3.5L17.5 3.5Q20.5 3.5 20.5 6.5L20.5 10.5Q20.5 13 18 13L14 13Q13 13 13 14L13 18Q13 20.5 10.5 20.5L6.5 20.5Q3.5 20.5 3.5 17.5L3.5 6.5Q3.5 3.5 6.5 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 3.5L17.5 3.5Q20.5 3.5 20.5 6.5L20.5 10.5Q20.5 13 18 13L14 13Q13 13 13 14L13 18Q13 20.5 10.5 20.5L6.5 20.5Q3.5 20.5 3.5 17.5L3.5 6.5Q3.5 3.5 6.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3.5L17.5 3.5Q20.5 3.5 20.5 6.5L20.5 10.5Q20.5 13 18 13L14 13Q13 13 13 14L13 18Q13 20.5 10.5 20.5L6.5 20.5Q3.5 20.5 3.5 17.5L3.5 6.5Q3.5 3.5 6.5 3.5z'/><path d='M9 3.5v4.5M3.5 13h5.5'/><path d='M9 8a5 5 0 0 1 4 5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
