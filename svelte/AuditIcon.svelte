<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.23 18.5H6.5a3 3 0 0 1-3-3V5.5a3 3 0 0 1 3-3H13a3 3 0 0 1 3 3V9'/><path d='M7 7h5.5M7 10.5h3'/><circle cx='16' cy='15.5' r='3.5'/><path d='M18.6 18.1l2.15 2.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16' cy='15.5' r='5.25' stroke-width='1.5'/><path d='M7 7h5.5M7 10.5h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='2.5' width='12.5' height='16' rx='3'/><circle cx='16' cy='15.5' r='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.6 18.1l2.15 2.15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='2.5' width='12.5' height='16' rx='3'/><circle cx='16' cy='15.5' r='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.23 18.5H6.5a3 3 0 0 1-3-3V5.5a3 3 0 0 1 3-3H13a3 3 0 0 1 3 3V9'/><path d='M7 7h5.5M7 10.5h3'/><circle cx='16' cy='15.5' r='3.5'/><path d='M18.6 18.1l2.15 2.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
