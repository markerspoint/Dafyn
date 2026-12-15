<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12a9 8 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 12z'/><path d='M9.25 13.5h5.5l.5 4.5a2.75 2.75 0 0 1-2.75 3h-1a2.75 2.75 0 0 1-2.75-3z'/><circle cx='8.75' cy='9' r='2' fill='currentColor' stroke='none'/><circle cx='14.75' cy='7.75' r='1.75' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2 13.5h20' stroke-width='1.5'/><circle cx='8.75' cy='9' r='1.5' fill='black' stroke-width='1.5'/><circle cx='14.75' cy='7.75' r='1.25' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12a9 8 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 12z'/><path d='M9.25 13.5h5.5l.5 4.5a2.75 2.75 0 0 1-2.75 3h-1a2.75 2.75 0 0 1-2.75-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 12a9 8 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 12z'/><path d='M9.25 13.5h5.5l.5 4.5a2.75 2.75 0 0 1-2.75 3h-1a2.75 2.75 0 0 1-2.75-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12a9 8 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 12z'/><path d='M9.25 13.5h5.5l.5 4.5a2.75 2.75 0 0 1-2.75 3h-1a2.75 2.75 0 0 1-2.75-3z'/><circle cx='8.75' cy='9' r='2' fill='currentColor' stroke='none'/><circle cx='14.75' cy='7.75' r='1.75' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
