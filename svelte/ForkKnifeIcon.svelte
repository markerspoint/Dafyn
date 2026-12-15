<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 3.5v4.25a2.83 2.83 0 0 0 5.67 0V3.5M7.51 3.5v17'/><path d='M15.54 13.42V3.97c2.36 0.71 3.78 3.31 3.78 7.56v1.89z'/><path d='M15.54 13.42V20.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.68 3.5v4.25a2.83 2.83 0 0 0 5.67 0V3.5z'/><path d='M15.54 13.42V3.97c2.36 0.71 3.78 3.31 3.78 7.56v1.89z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 2.08v5.67' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 3.5v4.25a2.83 2.83 0 0 0 5.67 0V3.5z'/><path d='M15.54 13.42V3.97c2.36 0.71 3.78 3.31 3.78 7.56v1.89z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 10.58V20.5M15.54 13.42V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.68 3.5v4.25a2.83 2.83 0 0 0 5.67 0V3.5z'/><path d='M15.54 13.42V3.97c2.36 0.71 3.78 3.31 3.78 7.56v1.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 3.5v4.25a2.83 2.83 0 0 0 5.67 0V3.5M7.51 3.5v17'/><path d='M15.54 13.42V3.97c2.36 0.71 3.78 3.31 3.78 7.56v1.89z'/><path d='M15.54 13.42V20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
