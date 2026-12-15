<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.5' width='17' height='10' rx='3'/><path d='M12 2.75c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/><path d='M12 8.25v2.25'/><path d='M3.5 14.75c1.4 1.25 2.85 1.25 4.25 0s2.85-1.25 4.25 0 2.85 1.25 4.25 0 2.85-1.25 4.25 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.75c1.4 1.25 2.85 1.25 4.25 0s2.85-1.25 4.25 0 2.85 1.25 4.25 0 2.85-1.25 4.25 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.5' width='17' height='10' rx='3'/><path d='M12 2.75c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25v2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='10.5' width='17' height='10' rx='3'/><path d='M12 2.75c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.5' width='17' height='10' rx='3'/><path d='M12 2.75c.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.6-1.5 1.5-2.5z'/><path d='M12 8.25v2.25'/><path d='M3.5 14.75c1.4 1.25 2.85 1.25 4.25 0s2.85-1.25 4.25 0 2.85 1.25 4.25 0 2.85-1.25 4.25 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
