<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.75 3.1 7.75 7.25 0 4.9-4.5 10.25-7.75 10.25S4.25 15.15 4.25 10.25C4.25 6.1 7.5 3 12 3z'/><path d='M7 10.25c2.25-.25 3.75 1 4 3-2.25.25-3.75-1-4-3zM17 10.25c-2.25-.25-3.75 1-4 3 2.25.25 3.75-1 4-3z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 10.25c2.25-.25 3.75 1 4 3-2.25.25-3.75-1-4-3zM17 10.25c-2.25-.25-3.75 1-4 3 2.25.25 3.75-1 4-3z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.75 3.1 7.75 7.25 0 4.9-4.5 10.25-7.75 10.25S4.25 15.15 4.25 10.25C4.25 6.1 7.5 3 12 3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3c4.5 0 7.75 3.1 7.75 7.25 0 4.9-4.5 10.25-7.75 10.25S4.25 15.15 4.25 10.25C4.25 6.1 7.5 3 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.75 3.1 7.75 7.25 0 4.9-4.5 10.25-7.75 10.25S4.25 15.15 4.25 10.25C4.25 6.1 7.5 3 12 3z'/><path d='M7 10.25c2.25-.25 3.75 1 4 3-2.25.25-3.75-1-4-3zM17 10.25c-2.25-.25-3.75 1-4 3 2.25.25 3.75-1 4-3z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
