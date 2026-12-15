<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5v5.15a2.5 2.5 0 0 0 .73 1.77l7.6 7.6a2.5 2.5 0 0 0 3.54 0l4.85-4.85a2.5 2.5 0 0 0 0-3.54l-7.6-7.6A2.5 2.5 0 0 0 10.85 3.5H5.5a2 2 0 0 0-2 2z'/><circle cx='8' cy='8' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='8' r='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5v5.15a2.5 2.5 0 0 0 .73 1.77l7.6 7.6a2.5 2.5 0 0 0 3.54 0l4.85-4.85a2.5 2.5 0 0 0 0-3.54l-7.6-7.6A2.5 2.5 0 0 0 10.85 3.5H5.5a2 2 0 0 0-2 2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.5v5.15a2.5 2.5 0 0 0 .73 1.77l7.6 7.6a2.5 2.5 0 0 0 3.54 0l4.85-4.85a2.5 2.5 0 0 0 0-3.54l-7.6-7.6A2.5 2.5 0 0 0 10.85 3.5H5.5a2 2 0 0 0-2 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5v5.15a2.5 2.5 0 0 0 .73 1.77l7.6 7.6a2.5 2.5 0 0 0 3.54 0l4.85-4.85a2.5 2.5 0 0 0 0-3.54l-7.6-7.6A2.5 2.5 0 0 0 10.85 3.5H5.5a2 2 0 0 0-2 2z'/><circle cx='8' cy='8' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
