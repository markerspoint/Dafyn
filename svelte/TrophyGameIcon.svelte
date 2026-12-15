<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11v6a5.5 5.5 0 0 1-11 0z'/><rect x='7.25' y='17.25' width='9.5' height='3.5' rx='1.75'/><path d='M6.5 5H5.1A1.1 1.1 0 0 0 4 6.1c0 2.1 1.3 3.7 3.1 4.1M17.5 5h1.4A1.1 1.1 0 0 1 20 6.1c0 2.1-1.3 3.7-3.1 4.1M12 14.5v2.75'/><path d='M12 5.1L12.91 7.25L15.23 7.45L13.47 8.98L14 11.25L12 10.05L10 11.25L10.53 8.98L8.77 7.45L11.09 7.25z' fill='currentColor' stroke-width='.8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.1L12.91 7.25L15.23 7.45L13.47 8.98L14 11.25L12 10.05L10 11.25L10.53 8.98L8.77 7.45L11.09 7.25z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11v6a5.5 5.5 0 0 1-11 0z'/><rect x='7.25' y='17.25' width='9.5' height='3.5' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 5H5.1A1.1 1.1 0 0 0 4 6.1c0 2.1 1.3 3.7 3.1 4.1M17.5 5h1.4A1.1 1.1 0 0 1 20 6.1c0 2.1-1.3 3.7-3.1 4.1M12 14.5v2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 3h11v6a5.5 5.5 0 0 1-11 0z'/><rect x='7.25' y='17.25' width='9.5' height='3.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3h11v6a5.5 5.5 0 0 1-11 0z'/><rect x='7.25' y='17.25' width='9.5' height='3.5' rx='1.75'/><path d='M6.5 5H5.1A1.1 1.1 0 0 0 4 6.1c0 2.1 1.3 3.7 3.1 4.1M17.5 5h1.4A1.1 1.1 0 0 1 20 6.1c0 2.1-1.3 3.7-3.1 4.1M12 14.5v2.75'/><path d='M12 5.1L12.91 7.25L15.23 7.45L13.47 8.98L14 11.25L12 10.05L10 11.25L10.53 8.98L8.77 7.45L11.09 7.25z' fill='currentColor' stroke-width='.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
