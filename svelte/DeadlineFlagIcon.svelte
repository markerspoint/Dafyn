<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h9.25a.9.9 0 0 1 .72 1.44L13.25 7.25l1.72 2.06a.9.9 0 0 1-.72 1.44H5z'/><path d='M5 3.75V21'/><circle cx='16.5' cy='16.5' r='4.25'/><path d='M16.5 14.5v2.25l1.25 1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 14.5v2.25l1.25 1' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h9.25a.9.9 0 0 1 .72 1.44L13.25 7.25l1.72 2.06a.9.9 0 0 1-.72 1.44H5z'/><circle cx='16.5' cy='16.5' r='4.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75V21'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 3.75h9.25a.9.9 0 0 1 .72 1.44L13.25 7.25l1.72 2.06a.9.9 0 0 1-.72 1.44H5z'/><circle cx='16.5' cy='16.5' r='4.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h9.25a.9.9 0 0 1 .72 1.44L13.25 7.25l1.72 2.06a.9.9 0 0 1-.72 1.44H5z'/><path d='M5 3.75V21'/><circle cx='16.5' cy='16.5' r='4.25'/><path d='M16.5 14.5v2.25l1.25 1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
