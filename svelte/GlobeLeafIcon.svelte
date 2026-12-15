<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='13.5' r='7.5'/><ellipse cx='10.5' cy='13.5' rx='3.25' ry='7.5'/><path d='M3 13.5h15'/><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10.5' cy='13.5' rx='3.25' ry='7.5' stroke-width='1.6'/><path d='M3 13.5h15' stroke-width='1.6'/><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='13.5' r='7.5'/><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.5' cy='13.5' r='7.5'/><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='13.5' r='7.5'/><ellipse cx='10.5' cy='13.5' rx='3.25' ry='7.5'/><path d='M3 13.5h15'/><path d='M15.5 8.5c0-3.5 2-5.5 5.5-5.5 0 3.5-2 5.5-5.5 5.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
