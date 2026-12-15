<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.5C3.5 6.75 7.5 3.5 12.25 3.5c4.75 0 8.25 3 8.25 7 0 2.75-1.5 4.5-3.75 5.25-1.75.6-2.5 1.75-3.25 3-.75 1.25-2 1.75-3.5 1.75-3.75 0-6.5-4-6.5-9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12.5' cy='10' r='2.5'/><path d='M7 13.5c.25 1.75 1 3 2 3.75'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 11.5C3.5 6.75 7.5 3.5 12.25 3.5c4.75 0 8.25 3 8.25 7 0 2.75-1.5 4.5-3.75 5.25-1.75.6-2.5 1.75-3.25 3-.75 1.25-2 1.75-3.5 1.75-3.75 0-6.5-4-6.5-9z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.5' cy='10' r='2.5' stroke-width='1.6'/><path d='M7 13.5c.25 1.75 1 3 2 3.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.5C3.5 6.75 7.5 3.5 12.25 3.5c4.75 0 8.25 3 8.25 7 0 2.75-1.5 4.5-3.75 5.25-1.75.6-2.5 1.75-3.25 3-.75 1.25-2 1.75-3.5 1.75-3.75 0-6.5-4-6.5-9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.5C3.5 6.75 7.5 3.5 12.25 3.5c4.75 0 8.25 3 8.25 7 0 2.75-1.5 4.5-3.75 5.25-1.75.6-2.5 1.75-3.25 3-.75 1.25-2 1.75-3.5 1.75-3.75 0-6.5-4-6.5-9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.5C3.5 6.75 7.5 3.5 12.25 3.5c4.75 0 8.25 3 8.25 7 0 2.75-1.5 4.5-3.75 5.25-1.75.6-2.5 1.75-3.25 3-.75 1.25-2 1.75-3.5 1.75-3.75 0-6.5-4-6.5-9z'/><circle cx='12.5' cy='10' r='2.5'/><path d='M7 13.5c.25 1.75 1 3 2 3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
