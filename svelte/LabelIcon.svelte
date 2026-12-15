<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.4 5.5h9.35a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8.4a2.5 2.5 0 0 1-1.9-.88l-3-3.5a2.5 2.5 0 0 1 0-3.24l3-3.5A2.5 2.5 0 0 1 8.4 5.5z'/><circle cx='8.5' cy='12' r='1.25'/><path d='M12.5 12h4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.5' cy='12' r='1.25' fill='black'/><path d='M12.5 12h4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.4 5.5h9.35a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8.4a2.5 2.5 0 0 1-1.9-.88l-3-3.5a2.5 2.5 0 0 1 0-3.24l3-3.5A2.5 2.5 0 0 1 8.4 5.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.4 5.5h9.35a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8.4a2.5 2.5 0 0 1-1.9-.88l-3-3.5a2.5 2.5 0 0 1 0-3.24l3-3.5A2.5 2.5 0 0 1 8.4 5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.4 5.5h9.35a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8.4a2.5 2.5 0 0 1-1.9-.88l-3-3.5a2.5 2.5 0 0 1 0-3.24l3-3.5A2.5 2.5 0 0 1 8.4 5.5z'/><circle cx='8.5' cy='12' r='1.25'/><path d='M12.5 12h4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
