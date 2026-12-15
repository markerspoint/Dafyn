<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='3' width='13' height='5' rx='1.75'/><path d='M9 8v10.75a1.75 1.75 0 0 0 1.75 1.75h2.5A1.75 1.75 0 0 0 15 18.75V8'/><path d='M10 3v5M14 3v5'/><path d='M9 12.25h6M9 16h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3v5M14 3v5' stroke-width='1.5'/><path d='M9 12.25h6M9 16h6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='3' width='13' height='5' rx='1.75'/><rect x='9' y='8' width='6' height='12.5' rx='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.5' y='3' width='13' height='5' rx='1.75'/><rect x='9' y='8' width='6' height='12.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='3' width='13' height='5' rx='1.75'/><path d='M9 8v10.75a1.75 1.75 0 0 0 1.75 1.75h2.5A1.75 1.75 0 0 0 15 18.75V8'/><path d='M10 3v5M14 3v5'/><path d='M9 12.25h6M9 16h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
