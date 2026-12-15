<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='12.5' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='7.75' y='3.25' width='8.5' height='8.25' rx='2'/><path d='M7.25 12.75v2M16.75 12.75v2M12 3.5v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 12.75v2M16.75 12.75v2M12 3.5v2'/><path d='M3 11.75h18' stroke-width='1.5'/><path d='M12 12v9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='12.5' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='7.75' y='3.25' width='8.5' height='8.25' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='12.5' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='7.75' y='3.25' width='8.5' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='12.5' y='12.5' width='8.5' height='8.25' rx='2'/><rect x='7.75' y='3.25' width='8.5' height='8.25' rx='2'/><path d='M7.25 12.75v2M16.75 12.75v2M12 3.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
