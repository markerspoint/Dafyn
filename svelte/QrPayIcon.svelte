<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='14' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='3.5' y='14' width='6.5' height='6.5' rx='2'/><path d='M6.75 6.75h.01M17.25 6.75h.01M6.75 17.25h.01'/><path d='M15 15h.01M19.5 15h.01M17.25 17.25h.01M15 19.5h.01M19.5 19.5h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 6.75h.01M17.25 6.75h.01M6.75 17.25h.01' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='14' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='3.5' y='14' width='6.5' height='6.5' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 15h.01M19.5 15h.01M17.25 17.25h.01M15 19.5h.01M19.5 19.5h.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='14' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='3.5' y='14' width='6.5' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='14' y='3.5' width='6.5' height='6.5' rx='2'/><rect x='3.5' y='14' width='6.5' height='6.5' rx='2'/><path d='M6.75 6.75h.01M17.25 6.75h.01M6.75 17.25h.01'/><path d='M15 15h.01M19.5 15h.01M17.25 17.25h.01M15 19.5h.01M19.5 19.5h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
