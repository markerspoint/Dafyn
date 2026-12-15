<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 5.75c0-1.75.6-3 1.75-3s1.75 1.25 1.75 3z'/><rect x='8.25' y='5.75' width='7.5' height='2.75' rx='1.25'/><rect x='7' y='8.5' width='10' height='12.75' rx='3'/><path d='M7 12.75h3M7 16.25h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 5.9h9M7.5 8.6h9' stroke-width='1.3'/><path d='M6 12.75h4M6 16.25h4' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 5.75c0-1.75.6-3 1.75-3s1.75 1.25 1.75 3z'/><rect x='8.25' y='5.75' width='7.5' height='2.75' rx='1.25'/><rect x='7' y='8.5' width='10' height='12.75' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.25 5.75c0-1.75.6-3 1.75-3s1.75 1.25 1.75 3z'/><rect x='8.25' y='5.75' width='7.5' height='2.75' rx='1.25'/><rect x='7' y='8.5' width='10' height='12.75' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 5.75c0-1.75.6-3 1.75-3s1.75 1.25 1.75 3z'/><rect x='8.25' y='5.75' width='7.5' height='2.75' rx='1.25'/><rect x='7' y='8.5' width='10' height='12.75' rx='3'/><path d='M7 12.75h3M7 16.25h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
