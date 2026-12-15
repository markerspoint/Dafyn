<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='2.75' width='7.5' height='3.75' rx='1.5'/><path d='M9.5 6.5h5v1.25c2.25.5 3.5 2 3.5 4.25v6.25a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V12c0-2.25 1.25-3.75 3.5-4.25z'/><path d='M6 13.25h12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 6.75h7' stroke-width='1.4'/><path d='M6 13.25h12' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='2.75' width='7.5' height='3.75' rx='1.5'/><path d='M9.5 6.5h5v1.25c2.25.5 3.5 2 3.5 4.25v6.25a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V12c0-2.25 1.25-3.75 3.5-4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.25' y='2.75' width='7.5' height='3.75' rx='1.5'/><path d='M9.5 6.5h5v1.25c2.25.5 3.5 2 3.5 4.25v6.25a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V12c0-2.25 1.25-3.75 3.5-4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='2.75' width='7.5' height='3.75' rx='1.5'/><path d='M9.5 6.5h5v1.25c2.25.5 3.5 2 3.5 4.25v6.25a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V12c0-2.25 1.25-3.75 3.5-4.25z'/><path d='M6 13.25h12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
