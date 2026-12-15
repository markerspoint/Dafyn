<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 3 15.5z'/><path d='M10 7.5L20.25 12a1.25 1.25 0 0 1 .75 1.15V16H10z'/><rect x='5.25' y='9.5' width='2.5' height='5' rx='1.25'/><path d='M11 16l1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='9.5' width='2.5' height='5' rx='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 3 15.5z'/><path d='M10 7.5L20.25 12a1.25 1.25 0 0 1 .75 1.15V16H10z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 16l1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 9.25a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 3 15.5z'/><path d='M10 7.5L20.25 12a1.25 1.25 0 0 1 .75 1.15V16H10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9.25a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5v6.25a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 3 15.5z'/><path d='M10 7.5L20.25 12a1.25 1.25 0 0 1 .75 1.15V16H10z'/><rect x='5.25' y='9.5' width='2.5' height='5' rx='1.25'/><path d='M11 16l1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25 1.5 2.25 1.5-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
