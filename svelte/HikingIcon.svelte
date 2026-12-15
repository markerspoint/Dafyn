<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.5h6a1 1 0 0 1 1 1v6.5l5.6 1.9a4 4 0 0 1 2.9 3.85V18.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5a1.5 1.5 0 0 1 1.5-1.5z'/><path d='M3.5 16.5h17'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8 7.5h2M8 10.75h2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5 3.5h6a1 1 0 0 1 1 1v6.5l5.6 1.9a4 4 0 0 1 2.9 3.85V18.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5a1.5 1.5 0 0 1 1.5-1.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.5h17' stroke-width='1.5'/><path d='M8 7.5h2M8 10.75h2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.5h6a1 1 0 0 1 1 1v6.5l5.6 1.9a4 4 0 0 1 2.9 3.85V18.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5a1.5 1.5 0 0 1 1.5-1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 3.5h6a1 1 0 0 1 1 1v6.5l5.6 1.9a4 4 0 0 1 2.9 3.85V18.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5a1.5 1.5 0 0 1 1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.5h6a1 1 0 0 1 1 1v6.5l5.6 1.9a4 4 0 0 1 2.9 3.85V18.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V5a1.5 1.5 0 0 1 1.5-1.5z'/><path d='M3.5 16.5h17'/><path d='M8 7.5h2M8 10.75h2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
