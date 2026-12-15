<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9.75' width='19' height='3' rx='1.5'/><rect x='13.5' y='12.75' width='6' height='7.75' rx='1.75'/><rect x='4.25' y='4.75' width='7.5' height='3' rx='1.25'/><path d='M5.25 12.75v7.75'/><path d='M15.5 16.25h2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 16.25h2'/><path d='M14 12.75h5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9.75' width='19' height='3' rx='1.5'/><rect x='13.5' y='12.75' width='6' height='7.75' rx='1.75'/><rect x='4.25' y='4.75' width='7.5' height='3' rx='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 12.75v7.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='9.75' width='19' height='3' rx='1.5'/><rect x='13.5' y='12.75' width='6' height='7.75' rx='1.75'/><rect x='4.25' y='4.75' width='7.5' height='3' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9.75' width='19' height='3' rx='1.5'/><rect x='13.5' y='12.75' width='6' height='7.75' rx='1.75'/><rect x='4.25' y='4.75' width='7.5' height='3' rx='1.25'/><path d='M5.25 12.75v7.75'/><path d='M15.5 16.25h2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
