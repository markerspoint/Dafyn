<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8.5' width='18.5' height='3.5' rx='1.75'/><path d='M7.25 8.5 10 3.5M16.75 8.5 14 3.5'/><path d='M4.25 12l1.4 6.35a2.75 2.75 0 0 0 2.7 2.15h7.3a2.75 2.75 0 0 0 2.7-2.15L19.75 12'/><path d='M9.5 15v2.5M14.5 15v2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12.5h15' stroke-width='1.5'/><path d='M9.5 15v2.5M14.5 15v2.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8.5' width='18.5' height='3.5' rx='1.75'/><path d='M4.25 11.5h15.5l-1.4 6.85a2.75 2.75 0 0 1-2.7 2.15H8.35a2.75 2.75 0 0 1-2.7-2.15z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5 10 3.5M16.75 8.5 14 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='8.5' width='18.5' height='3.5' rx='1.75'/><path d='M4.25 11.5h15.5l-1.4 6.85a2.75 2.75 0 0 1-2.7 2.15H8.35a2.75 2.75 0 0 1-2.7-2.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8.5' width='18.5' height='3.5' rx='1.75'/><path d='M7.25 8.5 10 3.5M16.75 8.5 14 3.5'/><path d='M4.25 12l1.4 6.35a2.75 2.75 0 0 0 2.7 2.15h7.3a2.75 2.75 0 0 0 2.7-2.15L19.75 12'/><path d='M9.5 15v2.5M14.5 15v2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
