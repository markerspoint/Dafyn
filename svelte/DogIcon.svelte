<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5c3 0 5.25 2.25 5.25 5.25v5.25c0 3.3-2.35 5.5-5.25 5.5s-5.25-2.2-5.25-5.5V9.75C6.75 6.75 9 4.5 12 4.5z'/><path d='M7.4 6.1 4.7 7a1.9 1.9 0 0 0-1.25 2.1l.65 4a1.4 1.4 0 0 0 2.6.5'/><path d='M16.6 6.1l2.7.9a1.9 1.9 0 0 1 1.25 2.1l-.65 4a1.4 1.4 0 0 1-2.6.5'/><path d='M11 15.25h2l-1 1z'/><path d='M9.75 11v0.5M14.25 11v0.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 7.5v6' stroke-width='1.5'/><path d='M17.25 7.5v6' stroke-width='1.5'/><path d='M11 15.25h2l-1 1z'/><path d='M9.75 11v0.5M14.25 11v0.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5c3 0 5.25 2.25 5.25 5.25v5.25c0 3.3-2.35 5.5-5.25 5.5s-5.25-2.2-5.25-5.5V9.75C6.75 6.75 9 4.5 12 4.5z'/><path d='M7.4 6.1 4.7 7a1.9 1.9 0 0 0-1.25 2.1l.65 4a1.4 1.4 0 0 0 2.6.5z'/><path d='M16.6 6.1l2.7.9a1.9 1.9 0 0 1 1.25 2.1l-.65 4a1.4 1.4 0 0 1-2.6.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 4.5c3 0 5.25 2.25 5.25 5.25v5.25c0 3.3-2.35 5.5-5.25 5.5s-5.25-2.2-5.25-5.5V9.75C6.75 6.75 9 4.5 12 4.5z'/><path d='M7.4 6.1 4.7 7a1.9 1.9 0 0 0-1.25 2.1l.65 4a1.4 1.4 0 0 0 2.6.5z'/><path d='M16.6 6.1l2.7.9a1.9 1.9 0 0 1 1.25 2.1l-.65 4a1.4 1.4 0 0 1-2.6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5c3 0 5.25 2.25 5.25 5.25v5.25c0 3.3-2.35 5.5-5.25 5.5s-5.25-2.2-5.25-5.5V9.75C6.75 6.75 9 4.5 12 4.5z'/><path d='M7.4 6.1 4.7 7a1.9 1.9 0 0 0-1.25 2.1l.65 4a1.4 1.4 0 0 0 2.6.5'/><path d='M16.6 6.1l2.7.9a1.9 1.9 0 0 1 1.25 2.1l-.65 4a1.4 1.4 0 0 1-2.6.5'/><path d='M11 15.25h2l-1 1z'/><path d='M9.75 11v0.5M14.25 11v0.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
