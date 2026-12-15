<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 13.5 6.5 20.5l3-1.5 1.5 2 1-5.5'/><path d='M15.75 13.5l1.75 7-3-1.5-1.5 2-1-5.5'/><circle cx='12' cy='9.25' r='6.25'/><circle cx='12' cy='9.25' r='2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 13.5 6.5 20.5l3-1.5 1.5 2 1-5.5z'/><path d='M15.75 13.5l1.75 7-3-1.5-1.5 2-1-5.5z'/><circle cx='12' cy='9.25' r='6.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.25 13.5 6.5 20.5l3-1.5 1.5 2 1-5.5z'/><path d='M15.75 13.5l1.75 7-3-1.5-1.5 2-1-5.5z'/><circle cx='12' cy='9.25' r='6.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 13.5 6.5 20.5l3-1.5 1.5 2 1-5.5'/><path d='M15.75 13.5l1.75 7-3-1.5-1.5 2-1-5.5'/><circle cx='12' cy='9.25' r='6.25'/><circle cx='12' cy='9.25' r='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
