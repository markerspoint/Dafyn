<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.5h8A2.5 2.5 0 0 1 18.5 5v5l1.5 2v6.5A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5V12l1.5-2V5A2.5 2.5 0 0 1 8 2.5z'/><rect x='8.25' y='5.5' width='7.5' height='5' rx='1.25'/><path d='M8.5 15.5h2'/><circle cx='15' cy='15.5' r='1.05' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='5.5' width='7.5' height='5' rx='1.25' fill='black'/><path d='M8.5 15.5h2'/><circle cx='15' cy='15.5' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.5h8A2.5 2.5 0 0 1 18.5 5v5l1.5 2v6.5A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5V12l1.5-2V5A2.5 2.5 0 0 1 8 2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 2.5h8A2.5 2.5 0 0 1 18.5 5v5l1.5 2v6.5A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5V12l1.5-2V5A2.5 2.5 0 0 1 8 2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.5h8A2.5 2.5 0 0 1 18.5 5v5l1.5 2v6.5A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5V12l1.5-2V5A2.5 2.5 0 0 1 8 2.5z'/><rect x='8.25' y='5.5' width='7.5' height='5' rx='1.25'/><path d='M8.5 15.5h2'/><circle cx='15' cy='15.5' r='1.05' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
