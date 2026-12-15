<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 7.75c1.5 1 2 2.5 1.5 4.5C17.75 17.25 12 21.25 4 20.75c-.75-.05-.9-1-.25-1.35C9 16.75 11.5 13.5 12.5 9.5c.5-2 3-2.85 5-1.75z'/><path d='M16.75 7.5c0-2 .75-3.5 2.75-4.75'/><path d='M15 11.5c-.5 2.25-1.75 4-3.25 5.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 11.5c-.5 2.25-1.75 4-3.25 5.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 7.75c1.5 1 2 2.5 1.5 4.5C17.75 17.25 12 21.25 4 20.75c-.75-.05-.9-1-.25-1.35C9 16.75 11.5 13.5 12.5 9.5c.5-2 3-2.85 5-1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.75 7.5c0-2 .75-3.5 2.75-4.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.5 7.75c1.5 1 2 2.5 1.5 4.5C17.75 17.25 12 21.25 4 20.75c-.75-.05-.9-1-.25-1.35C9 16.75 11.5 13.5 12.5 9.5c.5-2 3-2.85 5-1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 7.75c1.5 1 2 2.5 1.5 4.5C17.75 17.25 12 21.25 4 20.75c-.75-.05-.9-1-.25-1.35C9 16.75 11.5 13.5 12.5 9.5c.5-2 3-2.85 5-1.75z'/><path d='M16.75 7.5c0-2 .75-3.5 2.75-4.75'/><path d='M15 11.5c-.5 2.25-1.75 4-3.25 5.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
