<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 3.75h2.75a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4H13'/><path d='M8.75 8.25 12.5 12l-3.75 3.75M12.25 12H3.75'/><circle cx='16.4' cy='10.75' r='1' fill='currentColor' stroke='none'/><path d='M16.4 11.5v2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.4' cy='10.75' r='1.35' fill='black' stroke='none'/><path d='M16.4 11.5v2.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 3.75h2.75a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4H13z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 8.25 12.5 12l-3.75 3.75M12.25 12H3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13 3.75h2.75a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4H13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 3.75h2.75a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4H13'/><path d='M8.75 8.25 12.5 12l-3.75 3.75M12.25 12H3.75'/><circle cx='16.4' cy='10.75' r='1' fill='currentColor' stroke='none'/><path d='M16.4 11.5v2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
