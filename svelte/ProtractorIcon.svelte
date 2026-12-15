<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 18.5a1.5 1.5 0 0 1-1.5-1.5 9.25 9.25 0 0 1 18.5 0 1.5 1.5 0 0 1-1.5 1.5z'/><path d='M8 18.25V17a4 4 0 0 1 8 0v1.25M12 8.75v2M6.5 11.5l1.25 1.25M17.5 11.5l-1.25 1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 19V17a4 4 0 0 1 8 0v2z' fill='black'/><path d='M12 8.75v2M6.5 11.5l1.25 1.25M17.5 11.5l-1.25 1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 18.5a1.5 1.5 0 0 1-1.5-1.5 9.25 9.25 0 0 1 18.5 0 1.5 1.5 0 0 1-1.5 1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 18.5a1.5 1.5 0 0 1-1.5-1.5 9.25 9.25 0 0 1 18.5 0 1.5 1.5 0 0 1-1.5 1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 18.5a1.5 1.5 0 0 1-1.5-1.5 9.25 9.25 0 0 1 18.5 0 1.5 1.5 0 0 1-1.5 1.5z'/><path d='M8 18.25V17a4 4 0 0 1 8 0v1.25M12 8.75v2M6.5 11.5l1.25 1.25M17.5 11.5l-1.25 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
