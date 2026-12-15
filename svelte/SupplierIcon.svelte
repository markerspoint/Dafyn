<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18v-7.6c0-.4.2-.75.55-.95L8.5 7v3.5L13 8v3.5l4.25-2.5V4.75c0-.7.55-1.25 1.25-1.25h.75c.7 0 1.25.55 1.25 1.25V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.25 15.75h1.5M11.25 15.75h1.5M15.25 15.75h1.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18v-7.6c0-.4.2-.75.55-.95L8.5 7v3.5L13 8v3.5l4.25-2.5V4.75c0-.7.55-1.25 1.25-1.25h.75c.7 0 1.25.55 1.25 1.25V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 15.75h1.5M11.25 15.75h1.5M15.25 15.75h1.5' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18v-7.6c0-.4.2-.75.55-.95L8.5 7v3.5L13 8v3.5l4.25-2.5V4.75c0-.7.55-1.25 1.25-1.25h.75c.7 0 1.25.55 1.25 1.25V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18v-7.6c0-.4.2-.75.55-.95L8.5 7v3.5L13 8v3.5l4.25-2.5V4.75c0-.7.55-1.25 1.25-1.25h.75c.7 0 1.25.55 1.25 1.25V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18v-7.6c0-.4.2-.75.55-.95L8.5 7v3.5L13 8v3.5l4.25-2.5V4.75c0-.7.55-1.25 1.25-1.25h.75c.7 0 1.25.55 1.25 1.25V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z'/><path d='M7.25 15.75h1.5M11.25 15.75h1.5M15.25 15.75h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
