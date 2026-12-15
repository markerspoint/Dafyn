<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='9.5' width='11.25' height='11.25' rx='3.5'/><path d='M12.75 18.5l2.375-6.25 2.375 6.25M13.5 16.6h3.25'/><path d='M14 7.5V6.75a3.5 3.5 0 0 0-3.5-3.5H6.75a3.5 3.5 0 0 0-3.5 3.5v3.75a3.5 3.5 0 0 0 3.5 3.5h.75'/><path d='M5.75 6.75h5M8.25 6.75c0 2-.8 3.4-2.25 4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 18.5l2.375-6.25 2.375 6.25M13.5 16.6h3.25' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='9.5' width='11.25' height='11.25' rx='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 7.5V6.75a3.5 3.5 0 0 0-3.5-3.5H6.75a3.5 3.5 0 0 0-3.5 3.5v3.75a3.5 3.5 0 0 0 3.5 3.5h.75'/><path d='M5.75 6.75h5M8.25 6.75c0 2-.8 3.4-2.25 4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.5' y='9.5' width='11.25' height='11.25' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='9.5' width='11.25' height='11.25' rx='3.5'/><path d='M12.75 18.5l2.375-6.25 2.375 6.25M13.5 16.6h3.25'/><path d='M14 7.5V6.75a3.5 3.5 0 0 0-3.5-3.5H6.75a3.5 3.5 0 0 0-3.5 3.5v3.75a3.5 3.5 0 0 0 3.5 3.5h.75'/><path d='M5.75 6.75h5M8.25 6.75c0 2-.8 3.4-2.25 4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
