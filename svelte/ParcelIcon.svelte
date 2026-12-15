<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.5' width='17' height='14' rx='3.5'/><path d='M12 6.5c-1.4-2.6-4.25-3.2-4.25-1.6S10.5 6.5 12 6.5zm0 0c1.4-2.6 4.25-3.2 4.25-1.6S13.5 6.5 12 6.5z'/><path d='M12 6.5v14M3.5 13h17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7v13.5M4 13h16'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.5' width='17' height='14' rx='3.5'/><path d='M12 6.5c-1.4-2.6-4.25-3.2-4.25-1.6S10.5 6.5 12 6.5zm0 0c1.4-2.6 4.25-3.2 4.25-1.6S13.5 6.5 12 6.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.5' width='17' height='14' rx='3.5'/><path d='M12 6.5c-1.4-2.6-4.25-3.2-4.25-1.6S10.5 6.5 12 6.5zm0 0c1.4-2.6 4.25-3.2 4.25-1.6S13.5 6.5 12 6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.5' width='17' height='14' rx='3.5'/><path d='M12 6.5c-1.4-2.6-4.25-3.2-4.25-1.6S10.5 6.5 12 6.5zm0 0c1.4-2.6 4.25-3.2 4.25-1.6S13.5 6.5 12 6.5z'/><path d='M12 6.5v14M3.5 13h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
