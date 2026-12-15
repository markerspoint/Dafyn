<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13c2.5-2.5 5.75-3.75 9-3.75L14.5 5a.6.6 0 0 1 1.1.35l-.35 4.15c1.75.5 3.25 1.5 4.25 2.75L20.75 10.5v6l-1.25-1.75C17.5 16.75 14.75 18 11.25 18 8 18 5 16 2.75 13z'/><path d='M9.5 12v2.5M12.5 12v2.5'/><path d='M6.75 12.25v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 12v2.5M12.5 12v2.5'/><path d='M6.75 12.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13c2.5-2.5 5.75-3.75 9-3.75L14.5 5a.6.6 0 0 1 1.1.35l-.35 4.15c1.75.5 3.25 1.5 4.25 2.75L20.75 10.5v6l-1.25-1.75C17.5 16.75 14.75 18 11.25 18 8 18 5 16 2.75 13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 13c2.5-2.5 5.75-3.75 9-3.75L14.5 5a.6.6 0 0 1 1.1.35l-.35 4.15c1.75.5 3.25 1.5 4.25 2.75L20.75 10.5v6l-1.25-1.75C17.5 16.75 14.75 18 11.25 18 8 18 5 16 2.75 13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 13c2.5-2.5 5.75-3.75 9-3.75L14.5 5a.6.6 0 0 1 1.1.35l-.35 4.15c1.75.5 3.25 1.5 4.25 2.75L20.75 10.5v6l-1.25-1.75C17.5 16.75 14.75 18 11.25 18 8 18 5 16 2.75 13z'/><path d='M9.5 12v2.5M12.5 12v2.5'/><path d='M6.75 12.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
