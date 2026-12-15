<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8' width='4.5' height='9' rx='2.25'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25'/><path d='M7.25 8.72A5.5 7.5 0 0 1 16.75 8.72M7.25 16.28A5.5 7.5 0 0 0 16.75 16.28'/><path d='M5 8.25V9a7 7 0 0 1 14 0v-.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25V9a7 7 0 0 1 14 0v-.75' stroke-width='4.5'/><rect x='2.75' y='8' width='4.5' height='9' rx='2.25' stroke-width='4.5'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12.5' rx='5.5' ry='7.5'/><rect x='2.75' y='8' width='4.5' height='9' rx='2.25'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8' width='4.5' height='9' rx='2.25'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.25V9a7 7 0 0 1 14 0v-.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='12.5' rx='5.5' ry='7.5'/><rect x='2.75' y='8' width='4.5' height='9' rx='2.25'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='8' width='4.5' height='9' rx='2.25'/><rect x='16.75' y='8' width='4.5' height='9' rx='2.25'/><path d='M7.25 8.72A5.5 7.5 0 0 1 16.75 8.72M7.25 16.28A5.5 7.5 0 0 0 16.75 16.28'/><path d='M5 8.25V9a7 7 0 0 1 14 0v-.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
