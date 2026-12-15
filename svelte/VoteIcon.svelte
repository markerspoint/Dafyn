<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='3' width='9.5' height='7.25' rx='2'/><rect x='3.5' y='12.5' width='17' height='8' rx='3'/><path d='M10.25 6.75l1.25 1.25 2.25-2.25'/><path d='M8.5 16.25h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 6.75l1.25 1.25 2.25-2.25' stroke-width='1.6'/><path d='M8.5 16.25h7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='3' width='9.5' height='7.25' rx='2'/><rect x='3.5' y='12.5' width='17' height='8' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.25' y='3' width='9.5' height='7.25' rx='2'/><rect x='3.5' y='12.5' width='17' height='8' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.25' y='3' width='9.5' height='7.25' rx='2'/><rect x='3.5' y='12.5' width='17' height='8' rx='3'/><path d='M10.25 6.75l1.25 1.25 2.25-2.25'/><path d='M8.5 16.25h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
