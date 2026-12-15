<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3h3'/><path d='M9.25 3v3.5'/><circle cx='16' cy='16' r='5'/><path d='M16 13.5V16l1.75 1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16' cy='16' r='6.75' stroke-width='1.5'/><path d='M9.25 3v3.5' stroke-width='1.8'/><path d='M16 13.5V16l1.75 1.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3h3A7 7 0 0 1 15.5 9z'/><circle cx='16' cy='16' r='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.5 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3h3A7 7 0 0 1 15.5 9z'/><circle cx='16' cy='16' r='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3h3'/><path d='M9.25 3v3.5'/><circle cx='16' cy='16' r='5'/><path d='M16 13.5V16l1.75 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
