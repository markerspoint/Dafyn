<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.25' r='3.75'/><circle cx='16.5' cy='7.25' r='3.75'/><path d='M7.5 11v9.5M7.5 16.5H5.25M7.5 19.75H5.5M16.5 11v9.5M16.5 16.5h2.25M16.5 19.75h2'/><circle cx='7.5' cy='7.25' r='1' fill='currentColor' stroke='none'/><circle cx='16.5' cy='7.25' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.25' r='1.35' fill='black' stroke='none'/><circle cx='16.5' cy='7.25' r='1.35' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.25' r='3.75'/><circle cx='16.5' cy='7.25' r='3.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 11v9.5M7.5 16.5H5.25M7.5 19.75H5.5M16.5 11v9.5M16.5 16.5h2.25M16.5 19.75h2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.5' cy='7.25' r='3.75'/><circle cx='16.5' cy='7.25' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.25' r='3.75'/><circle cx='16.5' cy='7.25' r='3.75'/><path d='M7.5 11v9.5M7.5 16.5H5.25M7.5 19.75H5.5M16.5 11v9.5M16.5 16.5h2.25M16.5 19.75h2'/><circle cx='7.5' cy='7.25' r='1' fill='currentColor' stroke='none'/><circle cx='16.5' cy='7.25' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
