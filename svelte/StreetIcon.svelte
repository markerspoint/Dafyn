<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.5h6.8c.7 0 1.3.5 1.45 1.15l3.5 14.2c.25.85-.4 1.65-1.25 1.65H4.9c-.85 0-1.5-.8-1.25-1.65l3.5-14.2C7.3 4 7.9 3.5 8.6 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 6.25v1.5M12 11v2M12 16.5v2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.6 3.5h6.8c.7 0 1.3.5 1.45 1.15l3.5 14.2c.25.85-.4 1.65-1.25 1.65H4.9c-.85 0-1.5-.8-1.25-1.65l3.5-14.2C7.3 4 7.9 3.5 8.6 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25v1.5M12 11v2M12 16.5v2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.5h6.8c.7 0 1.3.5 1.45 1.15l3.5 14.2c.25.85-.4 1.65-1.25 1.65H4.9c-.85 0-1.5-.8-1.25-1.65l3.5-14.2C7.3 4 7.9 3.5 8.6 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.6 3.5h6.8c.7 0 1.3.5 1.45 1.15l3.5 14.2c.25.85-.4 1.65-1.25 1.65H4.9c-.85 0-1.5-.8-1.25-1.65l3.5-14.2C7.3 4 7.9 3.5 8.6 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.5h6.8c.7 0 1.3.5 1.45 1.15l3.5 14.2c.25.85-.4 1.65-1.25 1.65H4.9c-.85 0-1.5-.8-1.25-1.65l3.5-14.2C7.3 4 7.9 3.5 8.6 3.5z'/><path d='M12 6.25v1.5M12 11v2M12 16.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
