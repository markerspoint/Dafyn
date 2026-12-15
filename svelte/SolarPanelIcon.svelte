<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 3.5h11.2a1.5 1.5 0 0 1 1.45 1.12l2.3 8.5A1.5 1.5 0 0 1 19.9 15H4.1a1.5 1.5 0 0 1-1.45-1.88l2.3-8.5A1.5 1.5 0 0 1 6.4 3.5z'/><path d='M3.75 9.25h16.5M9.5 3.5 8.5 15M14.5 3.5l1 11.5'/><path d='M12 15v5.5M8.5 20.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 9.25h16.5M9.5 3.5 8.5 15M14.5 3.5l1 11.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 3.5h11.2a1.5 1.5 0 0 1 1.45 1.12l2.3 8.5A1.5 1.5 0 0 1 19.9 15H4.1a1.5 1.5 0 0 1-1.45-1.88l2.3-8.5A1.5 1.5 0 0 1 6.4 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15v5.5M8.5 20.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.4 3.5h11.2a1.5 1.5 0 0 1 1.45 1.12l2.3 8.5A1.5 1.5 0 0 1 19.9 15H4.1a1.5 1.5 0 0 1-1.45-1.88l2.3-8.5A1.5 1.5 0 0 1 6.4 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 3.5h11.2a1.5 1.5 0 0 1 1.45 1.12l2.3 8.5A1.5 1.5 0 0 1 19.9 15H4.1a1.5 1.5 0 0 1-1.45-1.88l2.3-8.5A1.5 1.5 0 0 1 6.4 3.5z'/><path d='M3.75 9.25h16.5M9.5 3.5 8.5 15M14.5 3.5l1 11.5'/><path d='M12 15v5.5M8.5 20.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
