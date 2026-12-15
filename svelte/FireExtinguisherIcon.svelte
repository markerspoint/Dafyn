<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='8.75' width='10' height='12.25' rx='3.5'/><rect x='8.5' y='4.75' width='4' height='4' rx='1'/><path d='M7 3h6.5'/><path d='M12.5 6.25h3a3.25 3.25 0 0 1 3.25 3.25v3.5'/><path d='M8.5 13.75h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 13.75h4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='8.75' width='10' height='12.25' rx='3.5'/><rect x='8.5' y='4.75' width='4' height='4' rx='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3h6.5'/><path d='M12.5 6.25h3a3.25 3.25 0 0 1 3.25 3.25v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.5' y='8.75' width='10' height='12.25' rx='3.5'/><rect x='8.5' y='4.75' width='4' height='4' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='8.75' width='10' height='12.25' rx='3.5'/><rect x='8.5' y='4.75' width='4' height='4' rx='1'/><path d='M7 3h6.5'/><path d='M12.5 6.25h3a3.25 3.25 0 0 1 3.25 3.25v3.5'/><path d='M8.5 13.75h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
