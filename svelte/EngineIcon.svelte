<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.5a2 2 0 0 1 2-2h6.25a2 2 0 0 1 1.4.6l1.35 1.4V19a1.5 1.5 0 0 1-1.5 1.5H8.5a2 2 0 0 1-2-2z'/><path d='M9 3.5h6M12 3.5v4M6.5 12.5H3.75v4.5H6.5M17.5 11.5h1.5l1.5-1.5v7.5L19 16h-1.5'/><path d='M12.5 10.5l-2 3.5h3l-2 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 10.5l-2 3.5h3l-2 3.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.5a2 2 0 0 1 2-2h6.25a2 2 0 0 1 1.4.6l1.35 1.4V19a1.5 1.5 0 0 1-1.5 1.5H8.5a2 2 0 0 1-2-2z'/><rect x='9' y='3.5' width='6' height='2' rx='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5h6M12 3.5v4M6.5 12.5H3.75v4.5H6.5M17.5 11.5h1.5l1.5-1.5v7.5L19 16h-1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 9.5a2 2 0 0 1 2-2h6.25a2 2 0 0 1 1.4.6l1.35 1.4V19a1.5 1.5 0 0 1-1.5 1.5H8.5a2 2 0 0 1-2-2z'/><rect x='9' y='3.5' width='6' height='2' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.5a2 2 0 0 1 2-2h6.25a2 2 0 0 1 1.4.6l1.35 1.4V19a1.5 1.5 0 0 1-1.5 1.5H8.5a2 2 0 0 1-2-2z'/><path d='M9 3.5h6M12 3.5v4M6.5 12.5H3.75v4.5H6.5M17.5 11.5h1.5l1.5-1.5v7.5L19 16h-1.5'/><path d='M12.5 10.5l-2 3.5h3l-2 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
