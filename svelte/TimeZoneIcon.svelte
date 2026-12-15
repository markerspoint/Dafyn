<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 17.94A7.25 7.25 0 1 1 17.94 9.81'/><path d='M3.5 10.75h13.5M10.75 3.5c-2.4 2-3.5 4.5-3.5 7.25s1.1 5.25 3.5 7.25M10.75 3.5c2.4 2 3.5 4.5 3.5 7.25'/><circle cx='17' cy='17' r='4'/><path d='M17 15v2l1.25 1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.75h13.5M10.75 3.5c-2.4 2-3.5 4.5-3.5 7.25s1.1 5.25 3.5 7.25M10.75 3.5c2.4 2 3.5 4.5 3.5 7.25' stroke-width='1.5'/><circle cx='17' cy='17' r='5.75' stroke-width='2'/><path d='M17 15v2l1.25 1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.75' cy='10.75' r='7.25'/><circle cx='17' cy='17' r='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.75' cy='10.75' r='7.25'/><circle cx='17' cy='17' r='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 17.94A7.25 7.25 0 1 1 17.94 9.81'/><path d='M3.5 10.75h13.5M10.75 3.5c-2.4 2-3.5 4.5-3.5 7.25s1.1 5.25 3.5 7.25M10.75 3.5c2.4 2 3.5 4.5 3.5 7.25'/><circle cx='17' cy='17' r='4'/><path d='M17 15v2l1.25 1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
