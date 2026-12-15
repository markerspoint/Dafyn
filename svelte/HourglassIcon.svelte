<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10a1.25 1.25 0 0 1 1.25 1.25c0 3.25-2.5 5.5-4.75 7.25 2.25 1.75 4.75 4 4.75 7.25A1.25 1.25 0 0 1 17 20.5H7a1.25 1.25 0 0 1-1.25-1.25c0-3.25 2.5-5.5 4.75-7.25C8.25 10.25 5.75 8 5.75 4.75A1.25 1.25 0 0 1 7 3.5z'/><path d='M9 18.25c.5-1.25 1.6-2.25 3-3.1 1.4.85 2.5 1.85 3 3.1z' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 18.25c.5-1.25 1.6-2.25 3-3.1 1.4.85 2.5 1.85 3 3.1z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10a1.25 1.25 0 0 1 1.25 1.25c0 3.25-2.5 5.5-4.75 7.25 2.25 1.75 4.75 4 4.75 7.25A1.25 1.25 0 0 1 17 20.5H7a1.25 1.25 0 0 1-1.25-1.25c0-3.25 2.5-5.5 4.75-7.25C8.25 10.25 5.75 8 5.75 4.75A1.25 1.25 0 0 1 7 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 3.5h10a1.25 1.25 0 0 1 1.25 1.25c0 3.25-2.5 5.5-4.75 7.25 2.25 1.75 4.75 4 4.75 7.25A1.25 1.25 0 0 1 17 20.5H7a1.25 1.25 0 0 1-1.25-1.25c0-3.25 2.5-5.5 4.75-7.25C8.25 10.25 5.75 8 5.75 4.75A1.25 1.25 0 0 1 7 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10a1.25 1.25 0 0 1 1.25 1.25c0 3.25-2.5 5.5-4.75 7.25 2.25 1.75 4.75 4 4.75 7.25A1.25 1.25 0 0 1 17 20.5H7a1.25 1.25 0 0 1-1.25-1.25c0-3.25 2.5-5.5 4.75-7.25C8.25 10.25 5.75 8 5.75 4.75A1.25 1.25 0 0 1 7 3.5z'/><path d='M9 18.25c.5-1.25 1.6-2.25 3-3.1 1.4.85 2.5 1.85 3 3.1z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
